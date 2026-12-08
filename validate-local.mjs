#!/usr/bin/env node
/**
 * MIT License. Pre-publish self-check for host PUBLISH_READY job (local mirror).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const required = [
  "README.md",
  "LICENSE",
  "repo.json",
  "SOURCES.md",
  "checklists/aws-cost-audit-checklist.md",
  "checklists/aws-cost-audit-checklist.csv",
  "checklists/cloud-billing-export-checklist.md",
  "checklists/cloud-billing-export-checklist.csv",
];

let failed = 0;
for (const rel of required) {
  const p = path.join(root, rel);
  if (!fs.existsSync(p)) {
    console.error(`MISSING: ${rel}`);
    failed++;
  }
}

const repo = JSON.parse(fs.readFileSync(path.join(root, "repo.json"), "utf8"));
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(repo.name)) {
  console.error("repo.json name must be lowercase-hyphen");
  failed++;
}
if (typeof repo.description !== "string" || repo.description.length > 200) {
  console.error("repo.json description must be string <= 200 chars");
  failed++;
}
if (!Array.isArray(repo.topics) || repo.topics.length < 3) {
  console.error("repo.json topics must be array with >= 3 entries");
  failed++;
}

const awsCsv = fs.readFileSync(
  path.join(root, "checklists/aws-cost-audit-checklist.csv"),
  "utf8",
);
const lines = awsCsv.trim().split("\n");
if (lines.length !== 15) {
  console.error(`AWS CSV expected 14 data rows + header, got ${lines.length - 1}`);
  failed++;
}

const secretRe = /(api[_-]?key|password\s*=|BEGIN (RSA |OPENSSH )?PRIVATE KEY)/i;
for (const rel of required) {
  const text = fs.readFileSync(path.join(root, rel), "utf8");
  if (secretRe.test(text)) {
    console.error(`Possible secret pattern in ${rel}`);
    failed++;
  }
}

if (failed) {
  console.error(`validate-local: FAIL (${failed} issues)`);
  process.exit(1);
}
console.log("validate-local: OK");
process.exit(0);