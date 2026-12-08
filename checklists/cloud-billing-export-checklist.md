# Multi-cloud billing export checklist

Use before sharing billing data with finance or an external reviewer. Sources are public vendor docs only.

## AWS

- [ ] **CUR to S3** — enable Cost and Usage Report with granularity finance needs ([CUR user guide](https://docs.aws.amazon.com/cur/latest/userguide/what-is-cur.html)).
- [ ] **Cost Explorer CSV fallback** — if CUR is pending, export monthly cost by service and tag for the same periods finance uses ([Cost Explorer](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html)).
- [ ] **History** — include 3–6 months when seasonality matters; keep credits, tax, and Savings Plan/RI rows finance treats as actuals.

## Microsoft Azure

- [ ] **Scheduled cost exports** — configure recurring CSV exports to storage from Cost Management ([Learn — export cost data](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/group-filter/export-data)).
- [ ] **Scope** — export at subscription or billing-account scope matching finance allocation.

## Google Cloud

- [ ] **BigQuery billing export** — enable standard or detailed usage cost export to a dataset you control ([GCP billing export](https://cloud.google.com/billing/docs/how-to/export-data-bigquery)).
- [ ] **Small estates** — billing console CSV is acceptable short term; BigQuery preferred for tag-level history.

## Before external share

- [ ] Redact account IDs if policy requires; keep service, usage type, region, tag, and cost columns intact.
- [ ] Confirm **export-only** scope — no production credentials required for a read-only file review.

Updated: 2026-12-07 · CC BY 4.0 · DigiScience Techsol