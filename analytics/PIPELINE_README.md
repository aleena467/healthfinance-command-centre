# Alberta Health Finance Automation

A synthetic, audit-friendly finance analytics project designed around the work of an Automation & Business Systems team. It models monthly budgets and actuals for healthcare cost centres, validates source data, calculates financial variances and year-end forecasts, and documents the controls needed for automated reporting.

All organizations, cost centres, amounts, and records are fictional. No Alberta Health Services or patient data is used.

## Business problem

Finance teams need a repeatable way to identify cost pressures early, explain material budget variances, forecast year-end results, and focus analyst review on exceptions. Manual spreadsheet consolidation makes those tasks slow and difficult to audit.

This project implements a small source-to-report workflow:

```text
Synthetic monthly ledger -> validation and transformation -> SQLite finance mart
                                                    |-> SQL variance analysis
                                                    |-> DAX measure library
                                                    |-> exception report for analyst review
```

## What it demonstrates

- Financial analysis: budget versus actual, dollar and percentage variance, YTD results, run-rate forecast, and labour/non-labour mix
- Data modelling: organization, program, cost centre, account category, fiscal period, budget, and actual dimensions/facts
- Automation: a reproducible Python pipeline that validates records, loads SQLite, and produces a material-variance exception queue
- Controls: uniqueness, completeness, valid-period, non-negative amount, and budget-existence checks
- Microsoft BI readiness: documented DAX measures that can be copied into Power BI or Microsoft Fabric
- Governance: synthetic-data statement, control log, exception ownership, and reconciliation outputs

## Run it

```bash
python3 etl/pipeline.py
python3 -m unittest discover -s tests -v
```

The pipeline writes generated files to `output/`:

- `finance_mart.sqlite`: a queryable reporting mart
- `variance_exceptions.csv`: cost centres requiring analyst review
- `control_summary.json`: pass/fail counts for each automated control

## Interview walkthrough

“I designed this as a controlled finance workflow, not just a dashboard. The pipeline rejects invalid records, reconciles loaded totals to the source, and creates an exception queue using configurable dollar and percentage thresholds. The SQL and DAX layers calculate the same core measures so the logic can be checked independently. In a production environment I would connect the ingestion layer to Oracle EBS or Fabric, schedule the refresh with Power Automate, and require analyst sign-off before distribution.”

## Next implementation steps

1. Connect the model to a Power BI report with an executive summary, variance waterfall, trend view, and cost-centre drill-through.
2. Add an approval flow that sends material exceptions to the responsible analyst and records resolution notes.
3. Replace the run-rate forecast with a seasonal model after sufficient historical data is available.

