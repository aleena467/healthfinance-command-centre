import csv
import tempfile
import unittest
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "etl"))
from pipeline import validate, write_exceptions


GOOD_ROW = {
    "fiscal_year": "2026", "period": "1", "organization": "North Health",
    "program": "Acute Care", "cost_centre": "AC100", "account_category": "Labour",
    "budget": "100000", "actual": "108000"
}


class PipelineTests(unittest.TestCase):
    def test_valid_row_passes_all_controls(self):
        self.assertTrue(all(result.passed for result in validate([GOOD_ROW])))

    def test_duplicate_key_is_rejected(self):
        result = {r.name: r for r in validate([GOOD_ROW, GOOD_ROW.copy()])}
        self.assertFalse(result["unique_finance_key"].passed)

    def test_material_variance_creates_exception(self):
        row = GOOD_ROW | {"actual": "130000"}
        with tempfile.TemporaryDirectory() as directory:
            target = Path(directory) / "exceptions.csv"
            write_exceptions([row], target)
            with target.open() as handle:
                records = list(csv.DictReader(handle))
        self.assertEqual(len(records), 1)
        self.assertEqual(records[0]["review_status"], "Open")


if __name__ == "__main__":
    unittest.main()

