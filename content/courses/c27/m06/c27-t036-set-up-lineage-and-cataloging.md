---
id: c27-t036
title: "Set up lineage and cataloging"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, set-up-lineage-and-cataloging]
objectives:
  - "Explain Set up lineage and cataloging in an interview."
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

**Set up lineage and cataloging**

## Short Interview Definition

A lineage and cataloging project registers sources, captures transformations, assigns owners and publishes searchable trusted datasets.

## Technical Definition

Scan SQL/ADLS/Databricks assets, configure supported lineage integrations, add glossary terms, owners and classifications, validate graph completeness.

## Detailed Explanation

A lineage and cataloging project registers sources, captures transformations, assigns owners and publishes searchable trusted datasets.

**How it works:** Scan SQL/ADLS/Databricks assets, configure supported lineage integrations, add glossary terms, owners and classifications, validate graph completeness.

**Example:** Trace a Power BI revenue measure to Gold, Silver, Bronze and source ERP tables.

## Simple Explanation

The core idea of set up lineage and cataloging is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Trace a Power BI revenue measure to Gold, Silver, Bronze and source ERP tables.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Scan SQL/ADLS/Databricks assets, configure supported lineage integrations, add glossary terms, owners and classifications, validate graph completeness.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

This diagram shows how **Set up lineage and cataloging** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC[("SQL / ADLS / Databricks")] --> SCAN["scan + classify (PII)"]
  SCAN --> CAT["data catalog<br/>owners, glossary, sensitivity"]
  CAT --> LIN["lineage: source -> pipeline -> report"]
  CAT --> ACC["access requests + policies"]
```

## Real-World Example

Trace a Power BI revenue measure to Gold, Silver, Bronze and source ERP tables.

## Common Mistakes

- Publishing an impressive graph that omits unsupported transformation hops.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Publishing an impressive graph that omits unsupported transformation hops. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Set up lineage and cataloging?
> level: Basic | type: Definition

A lineage and cataloging project registers sources, captures transformations, assigns owners and publishes searchable trusted datasets.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Scan SQL/ADLS/Databricks assets, configure supported lineage integrations, add glossary terms, owners and classifications, validate graph completeness.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Trace a Power BI revenue measure to Gold, Silver, Bronze and source ERP tables. Watch for: Publishing an impressive graph that omits unsupported transformation hops.

## Check Your Understanding

<details>
<summary>What is a key risk in set up lineage and cataloging?</summary>

**Answer:** Publishing an impressive graph that omits unsupported transformation hops.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for set up lineage and cataloging.
2. Design a validation or access test for: Trace a Power BI revenue measure to Gold, Silver, Bronze and source ERP tables.

## Summary

- A lineage and cataloging project registers sources, captures transformations, assigns owners and publishes searchable trusted datasets.
- Scan SQL/ADLS/Databricks assets, configure supported lineage integrations, add glossary terms, owners and classifications, validate graph completeness.
- **Avoid:** Publishing an impressive graph that omits unsupported transformation hops.
