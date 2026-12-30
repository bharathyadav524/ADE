---
id: c27-t006
title: "Great Expectations"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, great-expectations]
objectives:
  - "Explain Great Expectations in an interview."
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

**Great Expectations**

## Short Interview Definition

Great Expectations is an open-source data validation framework using reusable expectations and validation results.

## Technical Definition

Configure a data source, expectation suite or validation definition, checkpoint and action; run tests in pipelines and review results.

## Detailed Explanation

Great Expectations is an open-source data validation framework using reusable expectations and validation results.

**How it works:** Configure a data source, expectation suite or validation definition, checkpoint and action; run tests in pipelines and review results.

**Example:** Validate a staging table before promoting it to Silver.

## Simple Explanation

The core idea of great expectations is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Validate a staging table before promoting it to Silver.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Configure a data source, expectation suite or validation definition, checkpoint and action; run tests in pipelines and review results.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

This diagram shows how **Great Expectations** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  B[("incoming batch")] --> R["rules: not null, unique, range, freshness, referential"]
  R --> Q{"critical rule failed?"}
  Q -->|"no"| PUB[("publish to Silver/Gold")]
  Q -->|"yes"| QR[("quarantine table")] --> AL["alert data owner"]
```

## Real-World Example

Validate a staging table before promoting it to Silver.

## Platform Syntax Reference

```python
import great_expectations as gx
context = gx.get_context()  # Configure datasource and validation definition before running
```

**Not executed:** Reference only; adapt to your environment and permissions.

## Common Mistakes

- Assuming a successful framework run means every expectation passed.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Assuming a successful framework run means every expectation passed. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Great Expectations?
> level: Basic | type: Definition

Great Expectations is an open-source data validation framework using reusable expectations and validation results.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Configure a data source, expectation suite or validation definition, checkpoint and action; run tests in pipelines and review results.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Validate a staging table before promoting it to Silver. Watch for: Assuming a successful framework run means every expectation passed.

## Check Your Understanding

<details>
<summary>What is a key risk in great expectations?</summary>

**Answer:** Assuming a successful framework run means every expectation passed.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for great expectations.
2. Design a validation or access test for: Validate a staging table before promoting it to Silver.

## Summary

- Great Expectations is an open-source data validation framework using reusable expectations and validation results.
- Configure a data source, expectation suite or validation definition, checkpoint and action; run tests in pipelines and review results.
- **Avoid:** Assuming a successful framework run means every expectation passed.
