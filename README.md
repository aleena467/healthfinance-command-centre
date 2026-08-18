# HealthFinance Command Centre

An interactive healthcare finance automation portfolio project that turns synthetic monthly ledger data into decision-ready variance analysis, year-end forecasts, control evidence, and an analyst action workflow.

**[Open the live dashboard](https://healthfinance-command-centre.aleena467.chatgpt.site)**

> All organizations, cost centres, people, and financial amounts are fictional. This project contains no patient information and does not connect to Alberta production systems.

![HealthFinance executive overview](public/screenshots/executive-overview.png)

## Four connected product views

HealthFinance is designed as a small finance operating system rather than a single dashboard page:

1. **Executive overview** - KPIs, budget-to-actual trend, forecast scenarios, exceptions, and analyst workflow
2. **Variance intelligence** - budget bridge, root-cause drivers, controlled narrative draft, and cost-efficiency actions
3. **Controls and lineage** - automated checks, source reconciliation, ownership, and source-to-report traceability
4. **Automation audit** - refresh history, certification evidence, exception routing, and an orchestration blueprint

### Variance intelligence

![Variance intelligence and management commentary](public/screenshots/variance-intelligence.png)

This view connects a $233K unfavourable position to labour, supplies, volume, and offsetting drivers. The management-commentary draft is explicitly source-bounded and requires analyst approval.

### Controls and source-to-report lineage

![Controls, reconciliation, and data lineage](public/screenshots/controls-lineage.png)

The controls view demonstrates the reporting discipline expected in a finance environment: validation status, source-to-model reconciliation, control ownership, exception status, and lineage from source extract to decision product.

### Automation audit trail

![Automation audit trail and orchestration blueprint](public/screenshots/automation-audit.png)

The audit view records each reporting step and illustrates how a production workflow could be orchestrated through Microsoft Fabric, Power Automate, Teams, and ServiceNow. These named integrations are an architecture blueprint in this portfolio version; they are not represented as live production connections.

## Why I built it

Finance teams need more than attractive charts. They need to identify cost pressures early, understand what is driving a variance, forecast the year-end position, assign exceptions to accountable owners, and preserve evidence that controls and reviews were completed.

HealthFinance models that end-to-end workflow:

```text
Synthetic monthly ledger
        |
        v
Python validation and reconciliation
        |
        v
SQLite finance mart + SQL variance view
        |
        +--> DAX measure library for Power BI / Fabric
        |
        +--> Material-exception queue
        |
        v
Executive command centre + controlled analyst workflow
```

## Live demo walkthrough

### 1. Find the financial pressure

The opening view provides four decision signals:

- YTD actual expenditure against budget
- Net dollar and percentage variance
- Annual run-rate forecast against plan
- Automated control-health status

Use the **Organization** selector to isolate North, Central, or Edmonton results. Every KPI recalculates for the selected organization.

### 2. Test a forecast scenario

Open the **Forecast Lab** and switch between:

- **Base:** current run-rate assumptions
- **Pressure:** a 3.5% expenditure-pressure scenario
- **Recovery:** a 1.8% cost-recovery scenario

The projected actual and variance-to-plan update immediately.

![Pressure forecast scenario](public/screenshots/pressure-scenario.png)

### 3. Investigate material exceptions

The action queue ranks cost centres by budget, actual, variance, forecast, accountable owner, and status. Selecting a row opens the corresponding controlled workflow.

The example materiality rule flags a cost centre when both conditions are met:

```text
Unfavourable variance >= $25,000
AND
Unfavourable variance percentage >= 5%
```

### 4. Record analyst review

The workflow traces four states: detection, assignment, analyst review, and finance approval. Select **Record analyst review** to demonstrate how evidence and commentary could move an exception to the next approval stage.

## Power BI and DAX layer

This repository includes a real [DAX measure library](analytics/power-bi/measures.dax) for:

- Total Budget and Total Actual
- Variance Amount and Variance Percentage
- Unfavourable Variance
- Periods Elapsed
- Annual Run-Rate Forecast
- Forecast versus Annualized Budget
- Material Variance Flag
- Labour Mix Percentage

The web command centre is a custom interactive application, not an embedded `.pbix` report. The DAX and finance model are intentionally separated so the same business logic can be reproduced in Power BI or Microsoft Fabric without misrepresenting the web interface as Power BI.

## Financial controls

The Python pipeline applies and records four automated controls before loading the finance mart:

| Control | Purpose |
| --- | --- |
| Required fields | Reject incomplete finance records |
| Unique finance key | Prevent duplicate period/cost-centre/account combinations |
| Valid fiscal period | Restrict periods to 1-12 |
| Non-negative amounts | Reject invalid budget or actual values |

The pipeline also produces:

- `finance_mart.sqlite` - queryable reporting database
- `variance_exceptions.csv` - analyst review queue
- `control_summary.json` - pass/fail evidence for each control

## Data model

The synthetic source uses these reporting dimensions and measures:

| Field | Business meaning |
| --- | --- |
| Fiscal year and period | Reporting calendar grain |
| Organization | Fictional health organization |
| Program | Acute care, community care, diagnostics, or surgery |
| Cost centre | Unit of budget accountability |
| Account category | Labour or supplies |
| Budget | Approved period budget |
| Actual | Recorded period expenditure |

The SQL layer aggregates these records into a cost-centre variance view with YTD totals, variance, elapsed periods, and annual run-rate forecast.

## Repository map

```text
app/                         Interactive command-centre interface
analytics/data/              Synthetic monthly finance source
analytics/etl/               Validation, loading, and exception automation
analytics/sql/               Finance schema and reporting view
analytics/power-bi/          DAX measures for Power BI / Fabric
analytics/tests/             Automated pipeline tests
public/screenshots/          Portfolio screenshots
```

## Run the analytics pipeline

```bash
cd analytics
python3 etl/pipeline.py
python3 -m unittest discover -s tests -v
```

Expected result:

```text
Loaded 18 records; all 4 controls passed.
Ran 3 tests ... OK
```

## Run the dashboard locally

Requirements: Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Then open the local URL printed in the terminal.

## Design decisions

- **Controlled reporting:** validation happens before data reaches the reporting model.
- **Exception-based review:** analyst attention is directed to material issues instead of every cost centre.
- **Transparent forecast:** the first version uses an explainable run-rate calculation rather than an opaque model.
- **Independent calculation layers:** SQL and DAX express the core measures separately, making reconciliation possible.
- **No confidential data:** the entire workflow is safe to demonstrate publicly.

## Production roadmap

1. Replace the CSV input with an approved Oracle EBS extract or Fabric pipeline.
2. Build the semantic model and report pages in Power BI Desktop.
3. Schedule refresh and approval notifications through Power Automate.
4. Persist workflow commentary and approvals with role-based access.
5. Add seasonal forecasting and back-testing after sufficient historical periods are available.
6. Integrate ServiceNow for exception assignment and resolution tracking.

## Interview explanation

> “I designed HealthFinance as a controlled finance workflow rather than a generic dashboard. The pipeline validates and reconciles source records, the SQL and DAX layers calculate the core financial measures, and materiality rules create a focused analyst action queue. The interface then shows how an analyst can investigate a variance, compare forecast scenarios, record review evidence, and move the issue toward finance approval. In production, I would connect ingestion to Oracle EBS or Fabric and orchestrate approvals with Power Automate.”

## Author

**Aleena Chaudhary**  
Computing Science graduate based in Edmonton, Alberta
