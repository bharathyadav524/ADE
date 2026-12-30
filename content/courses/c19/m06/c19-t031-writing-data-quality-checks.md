---
id: c19-t031
title: "Writing data quality checks"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [python, data-engineering, writing-data-quality-checks]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Understand relevant Python syntax and a practical scenario.
prerequisites: [c19-t030]
related: [c19-t032]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft with examples, pending full editorial and browser review.
---

## Interview Question

**Writing data quality checks**

## Short Interview Definition

Data-quality checks are executable assertions over datasets, such as uniqueness, completeness, allowed ranges, referential integrity and reconciliation.

## Technical Definition

Data-quality checks are executable assertions over datasets, such as uniqueness, completeness, allowed ranges, referential integrity and reconciliation.

## Detailed Explanation

Data-quality checks are executable assertions over datasets, such as uniqueness, completeness, allowed ranges, referential integrity and reconciliation.

**Practical context:** Assert unique order_id and accepted+rejected=source count.

## Simple Explanation

Assert unique order_id and accepted+rejected=source count. The Python code or library performs a defined operation on records, files or services. Understanding its inputs and output makes the operation easier to troubleshoot.

## Why It Matters

Data-quality checks are executable assertions over datasets, such as uniqueness, completeness, allowed ranges, referential integrity and reconciliation. Reliable data pipelines need repeatable results, input validation, clear error handling and secure access to sources.

## How It Works Internally

1. **Identify the input.** Determine the source records, file, DataFrame or API request.
2. **Apply the technique.** Data-quality checks are executable assertions over datasets, such as uniqueness, completeness, allowed ranges, referential integrity and reconciliation.
3. **Observe the result.** Assert unique order_id and accepted+rejected=source count.
4. **Validate.** Check row counts, types, duplicates, errors and whether retries are safe.

## Visual Explanation

This diagram shows how **Writing data quality checks** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  B[("incoming batch")] --> R["rules: not null, unique, range, freshness, referential"]
  R --> Q{"critical rule failed?"}
  Q -->|"no"| PUB[("publish to Silver/Gold")]
  Q -->|"yes"| QR[("quarantine table")] --> AL["alert data owner"]
```

## Real-World Example

Assert unique order_id and accepted+rejected=source count.

## Python Syntax and Verified Output

```python
rows=[{"id":1,"amount":10},{"id":2,"amount":-5}]
print(sum(r["amount"]<0 for r in rows))
```

**Actual output (executed locally):**

```text
1
```

## Common Mistakes

- Ignoring input schema, missing fields or unexpected types.
- Treating an illustrative local example as a tested cloud integration.
- Retrying a non-idempotent write without duplicate protection.

## Troubleshooting

Reproduce the problem with a small known dataset. Inspect source availability, parsing, schema, transformations, permissions and output counts. Separate malformed data from transient network or service errors.

## Interview Questions

### Q: Writing data quality checks
> level: Basic | type: Definition

Data-quality checks are executable assertions over datasets, such as uniqueness, completeness, allowed ranges, referential integrity and reconciliation.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Assert unique order_id and accepted+rejected=source count.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Data-quality checks are executable assertions over datasets, such as uniqueness, completeness, allowed ranges, referential integrity and reconciliation. Check the expected records or operation against the example.

</details>

## Practice

1. Run or inspect the provided example and predict its result.
2. Change one input and explain the expected behavior.
3. Describe one data-quality check and one failure-handling step.

## Summary

- Data-quality checks are executable assertions over datasets, such as uniqueness, completeness, allowed ranges, referential integrity and reconciliation.
- Assert unique order_id and accepted+rejected=source count.
