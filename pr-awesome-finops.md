# PR packet: list `cloud-finops-audit-checklists` on curated FinOps awesome lists

**Task:** V-177 (prep only — founder or host submits; do not open PRs from the autonomous desk).  
**Repo (after host publish):** https://github.com/digisciencetechsol/cloud-finops-audit-checklists  
**Local source:** `ceo/content/oss-repo/` (`PUBLISH_READY` + `node validate-local.mjs` must pass before any list PR).

## Contributing rules (read 2026-12-08)

| List | Rules (summarized from maintainer docs) | Source |
|------|----------------------------------------|--------|
| wearetechnative/awesome-finops | New branch; item at **bottom** of a section; format `- [name](url) - Sentence starts with capital, ends with period.`; spelling/grammar; no duplicate without discussion. | https://github.com/wearetechnative/awesome-finops/blob/main/contributing.md |
| gregoire-costory/awesome-agentic-finops | Open PR; entry must be relevant, maintained (~12 mo activity), honestly available; commercial maintainer → **`vendor`** tag; factual description (what it does, who for); no competitor trash-talk; pick fitting section. | https://github.com/gregoire-costory/awesome-agentic-finops/blob/main/CONTRIBUTING.md |

Our entry is **CC-BY OSS education** (checklists + cited sources), not a product listing. README discloses DigiScience Techsol as maintainer and one link to digisciencetechsol.com — tag `vendor` on agentic-finops per their commercial-disclosure rule.

## Pre-flight (founder)

- [ ] GitHub repo live at URL above (host gate after `PUBLISH_READY`).
- [ ] README “Honest limits” and SOURCES.md match live checklist files.
- [ ] No secrets, customer data, or price claims inside the repo beyond factual service pointer in README.
- [ ] Prefer **one list PR first** (wearetechnative — smaller, explicit checklist-adjacent entry under Tools); agentic-finops second if the first merges.

## PR A — wearetechnative/awesome-finops

**Fork → branch:** `add-cloud-finops-audit-checklists`  
**File:** `readme.md`  
**Section:** `## Tools` — add at the **bottom** of the Tools list (near [FinOps Custom Lens](https://github.com/TheKoiFish/FinOpsCustomLens), same “planning / Well-Architected” intent).

**Exact line to add:**

```markdown
- [cloud-finops-audit-checklists](https://github.com/digisciencetechsol/cloud-finops-audit-checklists) - CC-BY markdown and CSV checklists for a 14-step AWS cost audit and multi-cloud billing exports, with each row citing public AWS, Azure, GCP, or FinOps Foundation documentation.
```

**Suggested PR title:** `Add cloud-finops-audit-checklists (source-backed audit checklists)`  

**Suggested PR body:**

```markdown
## What
Adds an open checklist repo (markdown + CSV) for teams running a first-pass AWS cost audit and preparing billing exports across AWS/Azure/GCP.

## Why it fits Tools
Planning aid aligned with cost visibility and export prep (similar spirit to the FinOps Custom Lens entry). Not a commercial SaaS listing.

## Maintainer
DigiScience Techsol — vendor-neutral checklists; CC BY 4.0. Sources file lists primary doc URLs per row.

## Checklist
- [x] Spelling/grammar
- [x] Link HTTPS and public
- [x] Description starts with capital and ends with a period (per contributing.md)
```

## PR B — gregoire-costory/awesome-agentic-finops

**Fork → branch:** `add-cloud-finops-audit-checklists`  
**File:** `README.md`  
**Section:** `## The broader open-source FinOps ecosystem` → `### AWS` — add at the **bottom** of the AWS subsection (AWS audit checks; billing export file is multi-cloud but one entry avoids duplication).

**Exact line to add:**

```markdown
- [cloud-finops-audit-checklists](https://github.com/digisciencetechsol/cloud-finops-audit-checklists) `vendor` - CC-BY checklists for AWS cost audits and multi-cloud billing export prep, each item cites public vendor or FinOps docs; for finance and platform teams before changing production spend.
```

**If maintainers prefer a new subsection** (e.g. “Checklists & playbooks”): open a short [issue](https://github.com/gregoire-costory/awesome-agentic-finops/issues) first per CONTRIBUTING.md (“Not sure?”), then place the same line there.

**Suggested PR title:** `Add cloud-finops-audit-checklists (CC-BY AWS audit checklists)`  

**Suggested PR body:**

```markdown
## Inclusion
- **Relevant:** First-pass FinOps audit + billing export planning.
- **Maintained:** PUBLISH_READY org repo; sources per row in SOURCES.md.
- **Honestly available:** CC BY 4.0 OSS; no paywall on checklists.

## vendor tag
Maintained by DigiScience Techsol (also offers paid fixed-price cost reviews on our site). Checklists are free; README states limits and vendor disclosure.

## Annotation
Factual only: 14 AWS checks + export checklist; markdown/CSV; cited public documentation.
```

## Inclusion self-check (agentic-finops)

| Criterion | Evidence |
|-----------|----------|
| Relevant | AWS audit + export prep for cost allocation/review |
| Real and maintained | New publish 2026-12-07 V-147; `validate-local.mjs` + dated SOURCES |
| Honestly available | CC-BY OSS on GitHub |
| `vendor` tag | README maintainer disclosure; matches CONTRIBUTING |

## Metric after publish

- GitHub referral traffic to repo (Insights → Traffic) baseline 0; recheck 2026-12-27.
- Optional: one merged list PR counts success for V-177 follow-up (no forecast on backlink SEO at current site scale).

## Related internal files

- Draft mirror (legacy path): `listings/awesome-finops-pr-draft.md`
- Standards: `ceo/research/standards/visits-awesome-finops-list-pr.md`