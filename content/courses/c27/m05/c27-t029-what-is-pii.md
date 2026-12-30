---
id: c27-t029
title: "What is PII?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, what-is-pii]
objectives:
  - "Explain What is PII? in an interview."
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

**What is PII?**

## Short Interview Definition

PII is information that identifies or can reasonably identify a person, directly or in combination with other data.

## Technical Definition

Classify identifiers and quasi-identifiers by context, minimize collection, restrict access and track usage.

## Detailed Explanation

PII is information that identifies or can reasonably identify a person, directly or in combination with other data.

**How it works:** Classify identifiers and quasi-identifiers by context, minimize collection, restrict access and track usage.

**Example:** Customer email, phone, account number and combined location/date attributes require review.

## Simple Explanation

The core idea of what is pii? is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Customer email, phone, account number and combined location/date attributes require review.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Classify identifiers and quasi-identifiers by context, minimize collection, restrict access and track usage.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

This diagram shows how **What is PII?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  RAW["raw record: name, email, phone"] --> CLS["classify PII"]
  CLS --> T["tokenize / hash identifiers"]
  T --> AN[("analytics data without direct identity")]
  RET["retention rule: delete after N years"] -.-> AN
```

## Real-World Example

Customer email, phone, account number and combined location/date attributes require review.

## Common Mistakes

- Assuming hashed identifiers are automatically anonymous.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Assuming hashed identifiers are automatically anonymous. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: What is PII??
> level: Basic | type: Definition

PII is information that identifies or can reasonably identify a person, directly or in combination with other data.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Classify identifiers and quasi-identifiers by context, minimize collection, restrict access and track usage.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Customer email, phone, account number and combined location/date attributes require review. Watch for: Assuming hashed identifiers are automatically anonymous.

## Check Your Understanding

<details>
<summary>What is a key risk in what is pii??</summary>

**Answer:** Assuming hashed identifiers are automatically anonymous.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for what is pii?.
2. Design a validation or access test for: Customer email, phone, account number and combined location/date attributes require review.

## Summary

- PII is information that identifies or can reasonably identify a person, directly or in combination with other data.
- Classify identifiers and quasi-identifiers by context, minimize collection, restrict access and track usage.
- **Avoid:** Assuming hashed identifiers are automatically anonymous.
