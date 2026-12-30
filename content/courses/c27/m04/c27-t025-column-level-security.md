---
id: c27-t025
title: "Column-level security"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, column-level-security]
objectives:
  - "Explain Column-level security in an interview."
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

**Column-level security**

## Short Interview Definition

Column-level security limits access to sensitive columns through grants, views or governed policies.

## Technical Definition

Expose approved views or column privileges and test access from all query endpoints.

## Detailed Explanation

Column-level security limits access to sensitive columns through grants, views or governed policies.

**How it works:** Expose approved views or column privileges and test access from all query endpoints.

**Example:** Analysts can read order amount but not customer phone numbers.

## Simple Explanation

The core idea of column-level security is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Analysts can read order amount but not customer phone numbers.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Expose approved views or column privileges and test access from all query endpoints.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

This diagram shows how **Column-level security** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  T[("sales table")] --> P{"user role"}
  P -->|"India manager"| R1["rows WHERE region = 'IN'"]
  P -->|"analyst"| R2["email masked: a***@x.com"]
  P -->|"admin"| R3["all rows, all columns"]
```

## Real-World Example

Analysts can read order amount but not customer phone numbers.

## Common Mistakes

- Hiding a column in UI while retaining direct SQL access.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Hiding a column in UI while retaining direct SQL access. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Column-level security?
> level: Basic | type: Definition

Column-level security limits access to sensitive columns through grants, views or governed policies.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Expose approved views or column privileges and test access from all query endpoints.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Analysts can read order amount but not customer phone numbers. Watch for: Hiding a column in UI while retaining direct SQL access.

## Check Your Understanding

<details>
<summary>What is a key risk in column-level security?</summary>

**Answer:** Hiding a column in UI while retaining direct SQL access.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for column-level security.
2. Design a validation or access test for: Analysts can read order amount but not customer phone numbers.

## Summary

- Column-level security limits access to sensitive columns through grants, views or governed policies.
- Expose approved views or column privileges and test access from all query endpoints.
- **Avoid:** Hiding a column in UI while retaining direct SQL access.
