---
id: c24-t091
title: "Incremental load with watermark"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, incremental-load-with-watermark]
objectives:
  - "'Incremental load with watermark' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t090]
related: [c24-t057, c24-t060]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Incremental load with watermark**

## Short Interview Definition

Project: incremental load from SQL using watermarks, landing changes to ADLS and merging into a target table.

## Technical Definition

Lookup old watermark → Lookup new max → Copy delta to ADLS/staging → MERGE (or Databricks MERGE into Delta) → update watermark → audit. Tumbling window or schedule trigger with run_date parameter.

## Detailed Explanation

Make each step idempotent; update watermark only after merge succeeds.

## Simple Explanation

Reading only new pages since the bookmark and updating the bookmark at the end.

## Why It Matters

Most asked hands-on scenario.

## How It Works Internally

1. Old wm.
2. New wm.
3. Copy delta.
4. Merge.
5. Update wm.
6. Audit.

## Visual Explanation

This diagram shows how **Incremental load with watermark** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  WM[("control table<br/>last_watermark = 2026-12-01")] --> Q["SELECT * FROM src<br/>WHERE modified > last_watermark"]
  Q --> LOAD["load changed rows<br/>(MERGE / upsert)"]
  LOAD --> UPD["update watermark = MAX(modified)<br/>only after success"]
  UPD --> WM
```

## Real-World Example

Daily delta of 150k rows instead of 80M full load.

## Common Mistakes

- Updating WM before merge.
- Not deduplicating delta.

## Troubleshooting

Missing rows → compare source count in range with copied rows; check time zones.

## Interview Questions

### Q: Walk through your incremental load.
> level: Intermediate | type: Scenario-based

Old/new watermark, delta copy, merge, update watermark, audit.

### Q: What if merge fails?
> level: Intermediate | type: Scenario-based

Watermark not updated; rerun picks up same range.

### Q: How handle deletes?
> level: Advanced | type: Scenario-based

CDC or soft-delete flag.

## Check Your Understanding

<details>
<summary>When update watermark?</summary>

**Answer:** After successful merge.

</details>

## Practice

1. Build it for Orders.

## Summary

- Watermark range.
- Merge.
- Idempotent.
