---
id: c24-t057
title: "Watermark pattern"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, watermark-pattern]
objectives:
  - "'Watermark pattern' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t056]
related: [c24-t049, c24-t091]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Watermark pattern**

## Short Interview Definition

The watermark pattern loads only rows changed since the last successful load, using a column like ModifiedDate or an increasing ID.

## Technical Definition

Steps: Lookup old watermark from control table; Lookup new watermark (MAX(col) from source); Copy rows where col > old AND col <= new; on success update control with new. Requires reliable, indexed, always-updated column; does not catch hard deletes.

## Detailed Explanation

Using the new watermark captured before copy avoids missing rows written during the copy.

## Simple Explanation

A bookmark in a book: next time start reading after the bookmark.

## Why It Matters

Most common incremental question.

## How It Works Internally

1. Read old watermark.
2. Read new max.
3. Copy range.
4. Update watermark only on success.

## Visual Explanation

This diagram shows how **Watermark pattern** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  WM[("control table<br/>last_watermark = 2026-12-01")] --> Q["SELECT * FROM src<br/>WHERE modified > last_watermark"]
  Q --> LOAD["load changed rows<br/>(MERGE / upsert)"]
  LOAD --> UPD["update watermark = MAX(modified)<br/>only after success"]
  UPD --> WM
```

## Real-World Example

A 500M-row table loads ~200k changed rows daily instead of a full copy.

## Python Simulation and Verified Output

```python
old_wm, rows = "2026-12-07 10:00", [("A","2026-12-07 09:00"),("B","2026-12-07 11:00"),("C","2026-12-08 08:00")]
new_wm = max(r[1] for r in rows)
load = [r[0] for r in rows if old_wm < r[1] <= new_wm]
print("load:", load, "| new watermark:", new_wm)
```

```text
load: ['B', 'C'] | new watermark: 2026-12-08 08:00
```

Executed locally with Python. It simulates the logic; it is not ADF code.

## Platform Syntax Reference

```sql
-- source query used in Copy (dynamic content)
SELECT * FROM dbo.Orders
WHERE ModifiedDate >  '@{activity('OldWM').output.firstRow.wm}'
  AND ModifiedDate <= '@{activity('NewWM').output.firstRow.new_wm}';
```

**Not executed:** Requires the target SQL database.

## Common Mistakes

- Updating watermark before Copy succeeds.
- Using a column not updated on every change.
- Expecting deletes to be captured.

## Troubleshooting

Missing rows → check time zone/precision of watermark and whether updates set ModifiedDate.

## Interview Questions

### Q: Explain watermark pattern.
> level: Intermediate | type: Definition

Load rows with column > last stored watermark, then update the watermark after success.

### Q: Why capture new max first?
> level: Advanced | type: Scenario-based

To bound the range and avoid missing rows written during the copy.

### Q: Does it capture deletes?
> level: Intermediate | type: Definition

No; use CDC/soft deletes.

## Check Your Understanding

<details>
<summary>When do you update the watermark?</summary>

**Answer:** After successful copy.

</details>

## Practice

1. Implement watermark for one table.

## Summary

- Old → new range.
- Update after success.
- No deletes.
