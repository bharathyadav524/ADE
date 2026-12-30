---
id: c27-t032
title: "Data anonymization and pseudonymization"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, data-anonymization-and-pseudonymization]
objectives:
  - "Explain Data anonymization and pseudonymization in an interview."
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

**Data anonymization and pseudonymization**

## Short Interview Definition

Anonymization aims to prevent identification; pseudonymization replaces identifiers but retains re-identification possibility under controls.

## Technical Definition

Tokenize identifiers with a separately protected mapping, suppress rare values and assess linkage/re-identification risk.

## Detailed Explanation

Anonymization aims to prevent identification; pseudonymization replaces identifiers but retains re-identification possibility under controls.

**How it works:** Tokenize identifiers with a separately protected mapping, suppress rare values and assess linkage/re-identification risk.

**Example:** Use pseudonymous customer IDs in analytics while storing mapping in a restricted vault.

## Simple Explanation

The core idea of data anonymization and pseudonymization is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Use pseudonymous customer IDs in analytics while storing mapping in a restricted vault.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Tokenize identifiers with a separately protected mapping, suppress rare values and assess linkage/re-identification risk.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

This diagram shows how **Data anonymization and pseudonymization** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  RAW["raw record: name, email, phone"] --> CLS["classify PII"]
  CLS --> T["tokenize / hash identifiers"]
  T --> AN[("analytics data without direct identity")]
  RET["retention rule: delete after N years"] -.-> AN
```

## Real-World Example

Use pseudonymous customer IDs in analytics while storing mapping in a restricted vault.

## Common Mistakes

- Calling reversible tokens fully anonymous.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Calling reversible tokens fully anonymous. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Data anonymization and pseudonymization?
> level: Basic | type: Definition

Anonymization aims to prevent identification; pseudonymization replaces identifiers but retains re-identification possibility under controls.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Tokenize identifiers with a separately protected mapping, suppress rare values and assess linkage/re-identification risk.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Use pseudonymous customer IDs in analytics while storing mapping in a restricted vault. Watch for: Calling reversible tokens fully anonymous.

## Check Your Understanding

<details>
<summary>What is a key risk in data anonymization and pseudonymization?</summary>

**Answer:** Calling reversible tokens fully anonymous.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for data anonymization and pseudonymization.
2. Design a validation or access test for: Use pseudonymous customer IDs in analytics while storing mapping in a restricted vault.

## Summary

- Anonymization aims to prevent identification; pseudonymization replaces identifiers but retains re-identification possibility under controls.
- Tokenize identifiers with a separately protected mapping, suppress rare values and assess linkage/re-identification risk.
- **Avoid:** Calling reversible tokens fully anonymous.
