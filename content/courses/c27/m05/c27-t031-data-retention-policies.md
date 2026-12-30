---
id: c27-t031
title: "Data retention policies"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, data-retention-policies]
objectives:
  - "Explain Data retention policies in an interview."
  - "Apply it in a governed production data platform."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 27 review draft.
---
## Interview Question

**Data retention policies**

## Short Interview Definition

A retention policy defines how long data is kept, when it is archived and when it is securely deleted, subject to legal holds.

## Technical Definition

Tag datasets by classification and purpose; apply storage lifecycle, table retention and deletion workflows; verify backups and replicas.

## Detailed Explanation

A retention policy defines how long data is kept, when it is archived and when it is securely deleted, subject to legal holds.

**How it works:** Tag datasets by classification and purpose; apply storage lifecycle, table retention and deletion workflows; verify backups and replicas.

**Example:** Delete raw logs after an approved period while retaining regulated financial records under legal hold.

## Simple Explanation

The core idea of data retention policies is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Delete raw logs after an approved period while retaining regulated financial records under legal hold.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Tag datasets by classification and purpose; apply storage lifecycle, table retention and deletion workflows; verify backups and replicas.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

This diagram shows how **Data retention policies** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  RAW["raw record: name, email, phone"] --> CLS["classify PII"]
  CLS --> T["tokenize / hash identifiers"]
  T --> AN[("analytics data without direct identity")]
  RET["retention rule: delete after N years"] -.-> AN
```

## Real-World Example

Delete raw logs after an approved period while retaining regulated financial records under legal hold.

## Common Mistakes

- Using Delta VACUUM as the only deletion mechanism for all copies and backups.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Using Delta VACUUM as the only deletion mechanism for all copies and backups. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Data retention policies?
> level: Basic | type: Definition

A retention policy defines how long data is kept, when it is archived and when it is securely deleted, subject to legal holds.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Tag datasets by classification and purpose; apply storage lifecycle, table retention and deletion workflows; verify backups and replicas.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Delete raw logs after an approved period while retaining regulated financial records under legal hold. Watch for: Using Delta VACUUM as the only deletion mechanism for all copies and backups.

## Check Your Understanding

<details>
<summary>What is a key risk in data retention policies?</summary>

**Answer:** Using Delta VACUUM as the only deletion mechanism for all copies and backups.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for data retention policies.
2. Design a validation or access test for: Delete raw logs after an approved period while retaining regulated financial records under legal hold.

## Summary

- A retention policy defines how long data is kept, when it is archived and when it is securely deleted, subject to legal holds.
- Tag datasets by classification and purpose; apply storage lifecycle, table retention and deletion workflows; verify backups and replicas.
- **Avoid:** Using Delta VACUUM as the only deletion mechanism for all copies and backups.
