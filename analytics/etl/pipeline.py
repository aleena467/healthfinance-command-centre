from __future__ import annotations

import csv
import json
import sqlite3
from collections import defaultdict
from dataclasses import dataclass
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "data" / "monthly_finance.csv"
OUTPUT = ROOT / "output"
DB = OUTPUT / "finance_mart.sqlite"


@dataclass(frozen=True)
class ControlResult:
    name: str
    passed: bool
    failures: int


REQUIRED = {
    "fiscal_year", "period", "organization", "program", "cost_centre",
    "account_category", "budget", "actual"
}


def read_rows(path: Path = SOURCE) -> list[dict[str, str]]:
    with path.open(newline="", encoding="utf-8") as handle:
        return list(csv.DictReader(handle))


def validate(rows: list[dict[str, str]]) -> list[ControlResult]:
    missing = sum(1 for row in rows if REQUIRED - set(row) or any(not row.get(k, "").strip() for k in REQUIRED))
    keys = [(r.get("fiscal_year"), r.get("period"), r.get("cost_centre"), r.get("account_category")) for r in rows]
    duplicates = len(keys) - len(set(keys))
    bad_periods = sum(1 for r in rows if not r.get("period", "").isdigit() or not 1 <= int(r["period"]) <= 12)
    bad_amounts = 0
    for row in rows:
        try:
            if float(row["budget"]) < 0 or float(row["actual"]) < 0:
                bad_amounts += 1
        except (KeyError, TypeError, ValueError):
            bad_amounts += 1
    return [
        ControlResult("required_fields", missing == 0, missing),
        ControlResult("unique_finance_key", duplicates == 0, duplicates),
        ControlResult("valid_fiscal_period", bad_periods == 0, bad_periods),
        ControlResult("non_negative_amounts", bad_amounts == 0, bad_amounts),
    ]


def load(rows: list[dict[str, str]], db_path: Path = DB) -> None:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    if db_path.exists():
        db_path.unlink()
    with sqlite3.connect(db_path) as connection:
        connection.executescript((ROOT / "sql" / "schema.sql").read_text())
        connection.executemany(
            """INSERT INTO monthly_finance VALUES
            (:fiscal_year, :period, :organization, :program, :cost_centre,
             :account_category, :budget, :actual)""",
            rows,
        )


def write_exceptions(rows: list[dict[str, str]], path: Path) -> None:
    totals: dict[tuple[str, str, str], dict[str, float]] = defaultdict(lambda: {"budget": 0.0, "actual": 0.0})
    for row in rows:
        key = (row["organization"], row["program"], row["cost_centre"])
        totals[key]["budget"] += float(row["budget"])
        totals[key]["actual"] += float(row["actual"])

    exceptions = []
    for (organization, program, cost_centre), amounts in sorted(totals.items()):
        variance = amounts["actual"] - amounts["budget"]
        variance_pct = variance / amounts["budget"] if amounts["budget"] else 0
        if variance >= 25_000 and variance_pct >= 0.05:
            exceptions.append({
                "organization": organization,
                "program": program,
                "cost_centre": cost_centre,
                "ytd_budget": round(amounts["budget"], 2),
                "ytd_actual": round(amounts["actual"], 2),
                "unfavourable_variance": round(variance, 2),
                "variance_pct": round(variance_pct, 4),
                "review_status": "Open",
            })
    path.parent.mkdir(parents=True, exist_ok=True)
    fields = ["organization", "program", "cost_centre", "ytd_budget", "ytd_actual", "unfavourable_variance", "variance_pct", "review_status"]
    with path.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=fields)
        writer.writeheader()
        writer.writerows(exceptions)


def main() -> None:
    rows = read_rows()
    controls = validate(rows)
    OUTPUT.mkdir(parents=True, exist_ok=True)
    (OUTPUT / "control_summary.json").write_text(json.dumps([c.__dict__ for c in controls], indent=2) + "\n")
    if not all(c.passed for c in controls):
        raise SystemExit("Validation failed; review output/control_summary.json")
    load(rows)
    write_exceptions(rows, OUTPUT / "variance_exceptions.csv")
    print(f"Loaded {len(rows)} records; all {len(controls)} controls passed.")


if __name__ == "__main__":
    main()

