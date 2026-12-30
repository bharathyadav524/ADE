---
id: c27-t026
title: "Dynamic data masking"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, dynamic-data-masking]
objectives:
  - "Explain Dynamic data masking in an interview."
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

**Dynamic data masking**

## Short Interview Definition

Dynamic data masking transforms sensitive values at query time based on identity and policy, while stored values remain unchanged.

## Technical Definition

Masking expressions or policy functions return redacted values for unauthorized queries; privileged users see originals.

## Detailed Explanation

Dynamic data masking transforms sensitive values at query time based on identity and policy, while stored values remain unchanged.

**How it works:** Masking expressions or policy functions return redacted values for unauthorized queries; privileged users see originals.

**Example:** Display only the last four digits of an account identifier.

## Simple Explanation

The core idea of dynamic data masking is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Display only the last four digits of an account identifier.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Masking expressions or policy functions return redacted values for unauthorized queries; privileged users see originals.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

This diagram shows how **Dynamic data masking** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  T[("sales table")] --> P{"user role"}
  P -->|"India manager"| R1["rows WHERE region = 'IN'"]
  P -->|"analyst"| R2["email masked: a***@x.com"]
  P -->|"admin"| R3["all rows, all columns"]
```

## Real-World Example

Display only the last four digits of an account identifier.

## Common Mistakes

- Treating masking as encryption or a substitute for access controls.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Treating masking as encryption or a substitute for access controls. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Dynamic data masking?
> level: Basic | type: Definition

Dynamic data masking transforms sensitive values at query time based on identity and policy, while stored values remain unchanged.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Masking expressions or policy functions return redacted values for unauthorized queries; privileged users see originals.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Display only the last four digits of an account identifier. Watch for: Treating masking as encryption or a substitute for access controls.

## Check Your Understanding

<details>
<summary>What is a key risk in dynamic data masking?</summary>

**Answer:** Treating masking as encryption or a substitute for access controls.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for dynamic data masking.
2. Design a validation or access test for: Display only the last four digits of an account identifier.

## Summary

- Dynamic data masking transforms sensitive values at query time based on identity and policy, while stored values remain unchanged.
- Masking expressions or policy functions return redacted values for unauthorized queries; privileged users see originals.
- **Avoid:** Treating masking as encryption or a substitute for access controls.
