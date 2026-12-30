---
id: c27-t016
title: "Data catalog"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, data-catalog]
objectives:
  - "Explain Data catalog in an interview."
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

**Data catalog**

## Short Interview Definition

A data catalog is a searchable inventory of datasets, schemas, descriptions, owners, classifications and usage.

## Technical Definition

Scan metadata from sources, enrich with business glossary and lineage, and provide discovery with access workflows.

## Detailed Explanation

A data catalog is a searchable inventory of datasets, schemas, descriptions, owners, classifications and usage.

**How it works:** Scan metadata from sources, enrich with business glossary and lineage, and provide discovery with access workflows.

**Example:** Analysts find the approved Gold revenue table rather than a raw duplicate.

## Simple Explanation

The core idea of data catalog is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Analysts find the approved Gold revenue table rather than a raw duplicate.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Scan metadata from sources, enrich with business glossary and lineage, and provide discovery with access workflows.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

This diagram shows how **Data catalog** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC[("SQL / ADLS / Databricks")] --> SCAN["scan + classify (PII)"]
  SCAN --> CAT["data catalog<br/>owners, glossary, sensitivity"]
  CAT --> LIN["lineage: source -> pipeline -> report"]
  CAT --> ACC["access requests + policies"]
```

## Real-World Example

Analysts find the approved Gold revenue table rather than a raw duplicate.

## Common Mistakes

- Cataloging stale tables without certification or freshness indicators.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Cataloging stale tables without certification or freshness indicators. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Data catalog?
> level: Basic | type: Definition

A data catalog is a searchable inventory of datasets, schemas, descriptions, owners, classifications and usage.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Scan metadata from sources, enrich with business glossary and lineage, and provide discovery with access workflows.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Analysts find the approved Gold revenue table rather than a raw duplicate. Watch for: Cataloging stale tables without certification or freshness indicators.

## Check Your Understanding

<details>
<summary>What is a key risk in data catalog?</summary>

**Answer:** Cataloging stale tables without certification or freshness indicators.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for data catalog.
2. Design a validation or access test for: Analysts find the approved Gold revenue table rather than a raw duplicate.

## Summary

- A data catalog is a searchable inventory of datasets, schemas, descriptions, owners, classifications and usage.
- Scan metadata from sources, enrich with business glossary and lineage, and provide discovery with access workflows.
- **Avoid:** Cataloging stale tables without certification or freshness indicators.
