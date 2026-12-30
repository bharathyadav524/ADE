---
id: c24-t049
title: "Control tables"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, control-tables]
objectives:
  - "'Control tables' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t048]
related: [c24-t048, c24-t057]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Control tables**

## Short Interview Definition

A control table stores configuration for each object to load: source, target, load type, watermark, active flag and priority.

## Technical Definition

Typical columns: id, source_system, schema_name, table_name, load_type (full/incremental), watermark_column, watermark_value, target_path, active, priority, mapping JSON. Separate audit table stores run results (RunId, rows, status, error, start/end).

## Detailed Explanation

Keep config and run logs separate; version control the DDL and seed data.

## Simple Explanation

A school timetable listing what each class does and when.

## Why It Matters

Designing it shows practical experience.

## How It Works Internally

1. Create control and audit tables.
2. Seed rows.
3. Lookup filters active rows.
4. Pipeline updates watermark/audit.

## Visual Explanation

```mermaid
erDiagram
  CONTROL ||--o{ AUDIT : "logs runs"
  CONTROL { int id string table_name string load_type string watermark_col string watermark_value bool active }
  AUDIT { string run_id int control_id int rows_copied string status string error }
```

## Real-World Example

Setting `active = 0` paused a problem table without a deployment.

## Platform Syntax Reference

```sql
CREATE TABLE etl.control (
  id INT IDENTITY PRIMARY KEY, source_system VARCHAR(50), schema_name VARCHAR(128),
  table_name VARCHAR(128), load_type VARCHAR(20), watermark_column VARCHAR(128),
  watermark_value DATETIME2, target_path VARCHAR(400), active BIT DEFAULT 1, priority INT DEFAULT 100);
```

**Not executed:** Requires the target SQL database.

## Common Mistakes

- Storing secrets in control tables.
- Mixing audit history into config table.

## Troubleshooting

Table not loading → check active flag and Lookup query filter.

## Interview Questions

### Q: What columns go in a control table?
> level: Intermediate | type: Definition

Object names, load type, watermark info, target path, active flag, priority.

### Q: Why separate audit table?
> level: Intermediate | type: Scenario-based

Keeps config clean and gives run history.

### Q: How do you pause one table?
> level: Basic | type: Scenario-based

Set active=0.

## Check Your Understanding

<details>
<summary>Where is the last watermark kept?</summary>

**Answer:** In the control (or watermark) table.

</details>

## Practice

1. Create control and audit tables.

## Summary

- Config per object.
- Separate audit.
- Active flag and priority.
