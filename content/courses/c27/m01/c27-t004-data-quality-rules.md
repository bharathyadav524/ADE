---
id: c27-t004
title: "Data quality rules"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, data-quality-rules]
objectives:
  - "Explain Data quality rules in an interview."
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

**Data quality rules**

## Short Interview Definition

Data quality rules are executable assertions such as non-null, unique, range, referential integrity and freshness checks.

## Technical Definition

Evaluate each rule against a batch or stream, record pass/fail and violation count, and apply warn, quarantine or fail actions.

## Detailed Explanation

Data quality rules are executable assertions such as non-null, unique, range, referential integrity and freshness checks.

**How it works:** Evaluate each rule against a batch or stream, record pass/fail and violation count, and apply warn, quarantine or fail actions.

**Example:** Reject orders with negative amount and quarantine missing customer IDs.

## Simple Explanation

The core idea of data quality rules is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Reject orders with negative amount and quarantine missing customer IDs.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Evaluate each rule against a batch or stream, record pass/fail and violation count, and apply warn, quarantine or fail actions.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

Concept map for **Data quality rules**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Quality, Governance & Security<br/>module: Data Quality"] --> T(["Data quality rules"])
  T --> D["What it is<br/>Evaluate each rule against a batch<br/>or stream, record pass/fail and<br/>violation count, and apply warn,<br/>quarantine or fail ..."]
  T --> W["Why it matters<br/>Reject orders with negative amount<br/>and quarantine missing customer<br/>IDs."]
  D --> E["Real example<br/>Reject orders with negative amount<br/>and quarantine missing customer<br/>IDs."]
  D --> M["Watch out<br/>Applying a fail-all rule to a<br/>low-priority optional field."]
```

## Real-World Example

Reject orders with negative amount and quarantine missing customer IDs.

## Platform Syntax Reference

```sql
SELECT COUNT(*) AS bad_rows FROM silver.orders WHERE order_id IS NULL OR amount < 0;
```

**Not executed:** Reference only; adapt to your environment and permissions.

## Common Mistakes

- Applying a fail-all rule to a low-priority optional field.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Applying a fail-all rule to a low-priority optional field. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Data quality rules?
> level: Basic | type: Definition

Data quality rules are executable assertions such as non-null, unique, range, referential integrity and freshness checks.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Evaluate each rule against a batch or stream, record pass/fail and violation count, and apply warn, quarantine or fail actions.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Reject orders with negative amount and quarantine missing customer IDs. Watch for: Applying a fail-all rule to a low-priority optional field.

## Check Your Understanding

<details>
<summary>What is a key risk in data quality rules?</summary>

**Answer:** Applying a fail-all rule to a low-priority optional field.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for data quality rules.
2. Design a validation or access test for: Reject orders with negative amount and quarantine missing customer IDs.

## Summary

- Data quality rules are executable assertions such as non-null, unique, range, referential integrity and freshness checks.
- Evaluate each rule against a batch or stream, record pass/fail and violation count, and apply warn, quarantine or fail actions.
- **Avoid:** Applying a fail-all rule to a low-priority optional field.
