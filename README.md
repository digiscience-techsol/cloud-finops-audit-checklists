# cloud-finops-audit-checklists

Source-backed **FinOps planning checklists** for teams running a first-pass cloud cost audit before changing production.

## Who this is for

- Finance and engineering leads who need a **repeatable week-one audit** on AWS.
- Platform teams preparing a **billing export** for internal review or an external fixed-price cost review (AWS CUR/CSV, Azure exports, GCP BigQuery).

## What is included

| File | Description |
|------|-------------|
| [checklists/aws-cost-audit-checklist.md](checklists/aws-cost-audit-checklist.md) | 14 checks: visibility, tags, waste, commitments, AI/GPU lines |
| [checklists/aws-cost-audit-checklist.csv](checklists/aws-cost-audit-checklist.csv) | Same checks for spreadsheets |
| [checklists/cloud-billing-export-checklist.md](checklists/cloud-billing-export-checklist.md) | Export steps per hyperscaler |
| [checklists/cloud-billing-export-checklist.csv](checklists/cloud-billing-export-checklist.csv) | Export checklist CSV |
| [SOURCES.md](SOURCES.md) | Primary documentation URLs |

Web mirror (same substance, updated with site editorial policy):  
https://digisciencetechsol.com/guides/aws-cost-audit-checklist/  
https://digisciencetechsol.com/guides/export-cloud-billing-data-aws-azure-gcp/

## At a glance

![The 14-check AWS cost audit in five stages](docs/audit-map.png)

## Quick scan (read-only)

`./scripts/find-idle-aws-resources.sh us-east-1` lists unattached EBS volumes (check 6), unassociated Elastic IPs (check 8) and snapshots older than 90 days (check 9). It needs AWS CLI v2 and credentials with `ec2:Describe*` only, and changes nothing. Review every result against your backup and ownership policy before deleting anything.

## Honest limits

- **Not affiliated with AWS, Microsoft, or Google.** Checklists summarize public vendor documentation and common practitioner routines.
- **Planning aids only** — not financial, tax, legal, or official audit advice.
- **No case studies or customer claims** in this repo.
- Checklists do not access your cloud accounts; you run checks in your own consoles.
- We do not guarantee savings, rankings, or list inclusion on third-party awesome lists.

## Maintainer and vendor disclosure

Maintained by **DigiScience Techsol** (`vendor` on curated FinOps lists). We also publish paid [fixed-price cloud and AI cost services](https://digisciencetechsol.com/pricing); this repository is **free content** under [CC BY 4.0](LICENSE). One backlink to our site appears above; checklist files themselves do not include sales copy.

## License

Checklist content: [Creative Commons Attribution 4.0 International](LICENSE) (CC BY 4.0).  
Attribution example: “DigiScience Techsol, cloud-finops-audit-checklists, CC BY 4.0”.

The `validate-local.mjs` script is MIT-licensed (see file header).

## Contributing

Issues and factual corrections welcome via GitHub after publish. Open a PR only to fix sources, typos, or check wording—no competitor comparisons or marketing language (see [awesome-agentic-finops contributing rules](https://github.com/gregoire-costory/awesome-agentic-finops/blob/main/CONTRIBUTING.md)).

## Local validation (maintainers)

```bash
node validate-local.mjs
```

Must pass before adding an empty `PUBLISH_READY` file for the host publish job.