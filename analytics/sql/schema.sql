CREATE TABLE monthly_finance (
    fiscal_year INTEGER NOT NULL,
    period INTEGER NOT NULL CHECK (period BETWEEN 1 AND 12),
    organization TEXT NOT NULL,
    program TEXT NOT NULL,
    cost_centre TEXT NOT NULL,
    account_category TEXT NOT NULL,
    budget NUMERIC NOT NULL CHECK (budget >= 0),
    actual NUMERIC NOT NULL CHECK (actual >= 0),
    PRIMARY KEY (fiscal_year, period, cost_centre, account_category)
);

CREATE VIEW cost_centre_variance AS
SELECT
    fiscal_year,
    organization,
    program,
    cost_centre,
    SUM(budget) AS ytd_budget,
    SUM(actual) AS ytd_actual,
    SUM(actual) - SUM(budget) AS variance_amount,
    CASE WHEN SUM(budget) = 0 THEN NULL
         ELSE (SUM(actual) - SUM(budget)) / SUM(budget)
    END AS variance_pct,
    MAX(period) AS periods_elapsed,
    SUM(actual) / MAX(period) * 12 AS annual_run_rate_forecast
FROM monthly_finance
GROUP BY fiscal_year, organization, program, cost_centre;

