---
id: c24-t050
title: "Looping over tables dynamically"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, looping-over-tables-dynamically]
objectives:
  - "'Looping over tables dynamically' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t049]
related: [c24-t040, c24-t048]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Looping over tables dynamically**

## Short Interview Definition

Looping over tables dynamically means Lookup returns table rows and ForEach passes each row's values to parameterized datasets and queries.

## Technical Definition

Inside ForEach: source dataset params `@item().schema_name`, `@item().table_name`; sink folder `@concat(item().source_system,'/',item().table_name)`; query built with @{item()...}. Use Switch on `@item().load_type` for full vs incremental.

## Detailed Explanation

Order by priority and use batchCount to control load on source.

## Simple Explanation

Reading each row of a register and doing the same task with that row's details.

## Why It Matters

Practical implementation question.

## How It Works Internally

1. Lookup ORDER BY priority.
2. ForEach batchCount.
3. Switch load_type.
4. Copy with item() values.
5. Log result.

## Visual Explanation

```mermaid
flowchart LR
  L["Lookup rows"] --> F["ForEach"]
  F --> S{"Switch load_type"}
  S -->|"full"| FC["Copy full"]
  S -->|"incremental"| IC["Copy with watermark"]
```

## Real-World Example

180 tables, batchCount 10, full and incremental handled by one Switch.

## Platform Syntax Reference

```json
"sqlReaderQuery": "SELECT * FROM [@{item().schema_name}].[@{item().table_name}]",
"sink folder": "@concat(item().source_system,'/',item().table_name,'/load_date=',formatDateTime(utcnow(),'yyyy-MM-dd'))"
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Unquoted table names with spaces.
- Not handling different load types.

## Troubleshooting

One iteration fails → open ForEach iteration in Monitor and check item() input.

## Interview Questions

### Q: How do you loop over tables?
> level: Intermediate | type: Scenario-based

Lookup + ForEach with item() into parameterized datasets.

### Q: How do you handle full vs incremental?
> level: Intermediate | type: Scenario-based

Switch on load_type.

### Q: How do you limit source load?
> level: Intermediate | type: Definition

batchCount.

## Check Your Understanding

<details>
<summary>How do you read table name in loop?</summary>

**Answer:** @item().table_name

</details>

## Practice

1. Loop 3 tables with Switch on load type.

## Summary

- Lookup → ForEach → item().
- Switch load type.
- batchCount control.
