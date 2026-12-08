# AWS cost audit checklist (14 checks)

Run these before production changes. Each item links to public AWS or FinOps documentation (see [SOURCES.md](../SOURCES.md)).

| # | Check | Primary source |
|---|-------|----------------|
| 1 | **Named bill owner** — one accountable owner per account or business unit reviews costs monthly | [AWS Cost Optimization pillar](https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/wellarchitected-cost-optimization-pillar.html) |
| 2 | **Cost Explorer enabled** — confirm Cost Explorer access and at least one monthly budget with email or SNS alerts | [Cost Explorer](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html); [Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html) |
| 3 | **Month-over-month service deltas** — compare last full month to the prior month by service; note material movers, not only total bill | [Cost Explorer](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html) |
| 4 | **Cost anomaly detection** — at least one monitor on high-spend services with notification before the monthly review | [Anomaly detection](https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html) |
| 5 | **Tag coverage** — measure share of spend with required allocation tags; untagged spend above your threshold is a finding | [Tagging best practices](https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html) |
| 6 | **Unattached EBS volumes** — list volumes in `available` state; attach owners or delete after backup policy check | [EBS volumes](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-volumes.html) |
| 7 | **Idle network assets** — flag load balancers and NAT gateways with no healthy targets or no recent traffic where safe to change | [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html) |
| 8 | **Elastic IP hygiene** — release unassociated Elastic IPs that bill while unused | [Elastic IP](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html) |
| 9 | **Snapshot and AMI retention** — align snapshot retention with backup policy; remove orphans where policy allows | [EBS snapshots](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-creating-snapshot.html) |
| 10 | **Rightsizing signal** — use Compute Optimizer or CPU/memory utilization for top EC2 and RDS spend | [Compute Optimizer](https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is.html) |
| 11 | **Commitment coverage vs utilization** — separate Savings Plan/RI coverage from utilization to avoid paying for unused commitment | [Savings Plans](https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html) |
| 12 | **Non-production schedules** — document stop/start or scale-down windows for dev and test estates | [Cost Optimization pillar](https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/wellarchitected-cost-optimization-pillar.html) |
| 13 | **Data transfer and observability** — review CloudWatch log retention and cross-AZ/region transfer on top services | [Cost Optimization pillar](https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/wellarchitected-cost-optimization-pillar.html) |
| 14 | **AI and GPU line items** — SageMaker, Bedrock, and GPU EC2 use the same ownership model as core compute | [FinOps for AI overview](https://www.finops.org/wg/finops-for-ai-overview/) |

**Pass criteria:** your team defines thresholds (for example tag coverage % or untagged spend cap). This file does not set numeric SLAs.

Updated: 2026-12-07 · CC BY 4.0 · DigiScience Techsol