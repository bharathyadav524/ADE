---
id: c27-t012
title: "Schema change detection"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, schema-change-detection]
objectives:
  - "Explain Schema change detection in an interview."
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

**Schema change detection**

## Short Interview Definition

Schema change detection compares incoming columns, types and constraints against a versioned contract.

## Technical Definition

Record schema fingerprints or registry versions; classify additive versus breaking changes and gate deployment.

## Detailed Explanation

Schema change detection compares incoming columns, types and constraints against a versioned contract.

**How it works:** Record schema fingerprints or registry versions; classify additive versus breaking changes and gate deployment.

**Example:** An API changes amount from decimal to string; pipeline quarantines the batch.

## Simple Explanation

The core idea of schema change detection is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

An API changes amount from decimal to string; pipeline quarantines the batch.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Record schema fingerprints or registry versions; classify additive versus breaking changes and gate deployment.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

Concept map for **Schema change detection**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Quality, Governance & Security<br/>module: Data Observability"] --> T(["Schema change detection"])
  T --> D["What it is<br/>Record schema fingerprints or<br/>registry versions, classify<br/>additive versus breaking changes<br/>and gate deployment."]
  T --> W["Why it matters<br/>An API changes amount from decimal<br/>to string, pipeline quarantines<br/>the batch."]
  D --> E["Real example<br/>An API changes amount from decimal<br/>to string, pipeline quarantines<br/>the batch."]
  D --> M["Watch out<br/>Auto-accepting incompatible type<br/>changes in Silver."]
```

## Real-World Example

An API changes amount from decimal to string; pipeline quarantines the batch.

## Common Mistakes

- Auto-accepting incompatible type changes in Silver.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Auto-accepting incompatible type changes in Silver. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Schema change detection?
> level: Basic | type: Definition

Schema change detection compares incoming columns, types and constraints against a versioned contract.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Record schema fingerprints or registry versions; classify additive versus breaking changes and gate deployment.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

An API changes amount from decimal to string; pipeline quarantines the batch. Watch for: Auto-accepting incompatible type changes in Silver.

## Check Your Understanding

<details>
<summary>What is a key risk in schema change detection?</summary>

**Answer:** Auto-accepting incompatible type changes in Silver.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for schema change detection.
2. Design a validation or access test for: An API changes amount from decimal to string; pipeline quarantines the batch.

## Summary

- Schema change detection compares incoming columns, types and constraints against a versioned contract.
- Record schema fingerprints or registry versions; classify additive versus breaking changes and gate deployment.
- **Avoid:** Auto-accepting incompatible type changes in Silver.
