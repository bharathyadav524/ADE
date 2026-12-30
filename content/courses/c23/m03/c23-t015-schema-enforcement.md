---
id: c23-t015
title: "Schema enforcement"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, schema-enforcement]
objectives:
  - "Answer 'Schema enforcement' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t014]
related: [c23-t016, c23-t011, c23-t034]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Schema enforcement**

## Short Interview Definition

Schema enforcement (schema validation) makes Delta reject writes whose columns or data types do not match the table schema, so bad data fails at write time instead of silently corrupting the table.

## Technical Definition

On write, Delta compares the DataFrame schema with the table's `metaData` schema. Writes fail with an `AnalysisException` if they contain extra columns not in the table (unless schema evolution is enabled), have incompatible types (for example string into integer), or differ only by case in column names. Missing nullable columns are filled with NULL. `NOT NULL` and `CHECK` constraints add row-level validation and fail the whole transaction on violation.

## Detailed Explanation

Schema enforcement is the 'C' (consistency) in Delta's ACID. It protects Silver and Gold contracts:

- **Extra column** in source → write fails (no silent new columns).
- **Type mismatch** (`amount` string vs decimal) → write fails.
- **Missing nullable column** → allowed, filled with NULL.
- **Constraint violation** (`amount < 0`) → whole write fails.

The idea is 'fail fast and loudly'. It is much cheaper to fix a failed job than to find wrong numbers in a CFO report weeks later.

**Practical situation:** An upstream API starts sending `amount` as a string like `"1,200.50"`. The Silver write fails immediately with a schema mismatch, the on-call engineer fixes the parsing, and Gold never receives broken numbers.

## Simple Explanation

It is like a railway reservation form: if you write letters in the age box, the clerk rejects the form at the counter. The wrong data never gets into the system.

## Why It Matters

Interviewers check whether you know how Delta prevents silent schema drift and how enforcement differs from evolution.

## How It Works Internally

1. Writer prepares DataFrame with its schema.
2. Delta reads the table schema from the log's metaData.
3. Delta compares column names, types and nullability.
4. Delta evaluates NOT NULL and CHECK constraints on the rows.
5. Any violation → transaction aborted, nothing committed.

## Visual Explanation

This diagram shows how **Schema enforcement** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  NEW["incoming batch with new column"] --> CHK{"schema matches?"}
  CHK -->|"yes"| W["write"]
  CHK -->|"no, enforcement"| ERR["reject write"]
  CHK -->|"no, mergeSchema = true"| EV["evolve: add column"]
```

## Comparison Table

| Incoming change | Default behavior |
| --- | --- |
| Extra column | Rejected |
| Incompatible type | Rejected |
| Missing nullable column | Accepted, filled with NULL |
| Column name differs only by case | Rejected |
| CHECK constraint violated | Whole write rejected |

## Real-World Example

A hospital data team added `CHECK (discharge_date >= admit_date)` to a Silver admissions table. A source bug swapping the dates was caught on the first load instead of producing negative lengths of stay in reports.

## Python Syntax and Verified Output

```python
table_schema = {"order_id": "int", "amount": "float"}
def validate(row):
    extra = set(row) - set(table_schema)
    if extra:
        return f"FAIL: extra columns {sorted(extra)}"
    for col, typ in table_schema.items():
        val = row.get(col)
        if val is not None and type(val).__name__ != typ:
            return f"FAIL: {col} expected {typ}, got {type(val).__name__}"
    if row.get("amount") is not None and row["amount"] < 0:
        return "FAIL: CHECK amount >= 0"
    return "OK"
print(validate({"order_id": 1, "amount": 99.5}))
print(validate({"order_id": 2, "amount": "99.5"}))
print(validate({"order_id": 3, "amount": 10.0, "coupon": "X"}))
print(validate({"order_id": 4, "amount": -5.0}))
```

```text
OK
FAIL: amount expected float, got str
FAIL: extra columns ['coupon']
FAIL: CHECK amount >= 0
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
ALTER TABLE main.silver.orders ADD CONSTRAINT amount_non_negative CHECK (amount >= 0);
ALTER TABLE main.silver.orders ALTER COLUMN order_id SET NOT NULL;
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Turning on schema evolution everywhere, which disables protection.
- Casting everything to string in Bronze and never enforcing types in Silver.
- Adding a CHECK constraint to a table that already has violating rows (the ALTER fails).

## Troubleshooting

For 'A schema mismatch detected when writing to the Delta table': compare `df.printSchema()` with `DESCRIBE TABLE`. Decide whether the change is a bug (fix the source/cast) or an approved change (use explicit schema evolution). For constraint errors, query the batch for violating rows before writing.

## Interview Questions

### Q: What is schema enforcement in Delta?
> level: Basic | type: Definition

Delta validates incoming data against the table schema and rejects writes with extra columns or incompatible types.

### Q: What happens if an incoming DataFrame is missing a nullable column?
> level: Intermediate | type: Definition

The write succeeds and the missing column is filled with NULL.

### Q: Schema enforcement vs CHECK constraints?
> level: Intermediate | type: Comparison

Enforcement checks column structure and types; CHECK constraints check row values against a condition.

### Q: Where would you enforce strict schemas in Medallion architecture?
> level: Advanced | type: Scenario-based

Loosely in Bronze (capture raw), strictly in Silver and Gold where downstream contracts depend on stable types.

## Check Your Understanding

<details>
<summary>A source adds a new column `coupon_code`. What happens on a normal append to Silver?</summary>

**Answer:** The write fails with a schema mismatch unless schema evolution is explicitly enabled.

</details>

## Practice

1. Trigger a schema mismatch on a test table and read the error.
2. Add a CHECK constraint and try inserting a violating row.
3. Write a pre-write validation that reports bad rows before the commit.

## Summary

- Delta rejects extra columns and wrong types by default.
- NOT NULL and CHECK constraints validate row values.
- Fail fast at write time to protect Silver and Gold.
