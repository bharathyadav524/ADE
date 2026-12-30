---
id: c24-t059
title: "CDC in ADF"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, cdc-in-adf]
objectives:
  - "'CDC in ADF' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t058]
related: [c24-t057, c24-t060]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**CDC in ADF**

## Short Interview Definition

CDC (Change Data Capture) in ADF loads inserts, updates and deletes from source change logs instead of timestamps.

## Technical Definition

Options: (1) Mapping Data Flow source with change data capture enabled for supported sources (e.g., SQL CDC, Azure SQL change tracking) which tracks checkpoints; (2) the ADF Change Data Capture resource (top-level, continuous/micro-batch from supported sources to targets); (3) Copy from SQL CDC functions (`cdc.fn_cdc_get_net_changes_...`) with LSN watermarks; (4) SAP CDC connector. Deletes are captured as operation flags.

## Detailed Explanation

Use CDC when deletes matter or no reliable timestamp exists. Check source CDC enablement and supported connectors in current docs.

## Simple Explanation

Instead of comparing two photos, you read the shop's daily change register.

## Why It Matters

Advanced incremental question.

## How It Works Internally

1. Enable CDC/change tracking on source.
2. Read changes since last checkpoint/LSN.
3. Apply inserts/updates/deletes to target.
4. Store checkpoint.

## Visual Explanation

This diagram shows how **CDC in ADF** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC[("source DB")] --> LOG["transaction log / CDC table"]
  LOG --> OPS["insert, update, delete rows + operation"]
  OPS --> APPLY["MERGE into target in order"]
  APPLY --> T[("target in sync")]
```

## Real-World Example

Customer deletes in CRM now propagate to the lake, which watermark loads missed.

## Platform Syntax Reference

```sql
-- Reference only: enable CDC in SQL Server
EXEC sys.sp_cdc_enable_db;
EXEC sys.sp_cdc_enable_table @source_schema='dbo', @source_name='Orders', @role_name=NULL, @supports_net_changes=1;
```

**Not executed:** Requires the target SQL database.

## Common Mistakes

- Assuming every connector supports CDC.
- Losing the checkpoint and reprocessing everything.

## Troubleshooting

No changes returned → check CDC agent/jobs on SQL Server, retention cleanup, and checkpoint key.

## Interview Questions

### Q: What is CDC?
> level: Intermediate | type: Definition

Capturing inserts, updates, deletes from source change logs.

### Q: Watermark vs CDC?
> level: Advanced | type: Comparison

Watermark misses deletes and needs a timestamp; CDC captures all change types.

### Q: How does ADF do CDC?
> level: Advanced | type: Definition

Data flow CDC-enabled sources, the CDC resource, Copy from CDC functions, or SAP CDC.

## Check Your Understanding

<details>
<summary>Which incremental method captures deletes?</summary>

**Answer:** CDC.

</details>

## Practice

1. Enable CDC on a test table and query changes.

## Summary

- Captures I/U/D.
- Several ADF options.
- Store checkpoints.
