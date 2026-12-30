---
id: c23-t034
title: "Data quality between layers"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, data-quality-between-layers]
objectives:
  - "Answer 'Data quality between layers' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t033]
related: [c23-t015, c23-t032, c23-t031]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Data quality between layers**

## Short Interview Definition

Data quality between layers means checking data at each Medallion step (Bronze → Silver → Gold) with rules for completeness, validity, uniqueness, consistency and freshness, and handling failures by quarantining, alerting or stopping the pipeline.

## Technical Definition

Tools: Delta `CHECK` and `NOT NULL` constraints (fail the write), Lakeflow/Delta Live Tables expectations (`EXPECT ... ON VIOLATION DROP ROW | FAIL UPDATE` or warn), custom validation queries, Great Expectations or Soda, and reconciliation checks (row counts, sums). Results are logged to a data quality metrics table with run ID, rule, pass/fail counts and thresholds. Severity decides action: warn, quarantine row, or block publishing of Gold.

## Detailed Explanation

Common checks per layer:

| Layer | Checks |
| --- | --- |
| Bronze | File arrived, row count > 0, parseable records, freshness |
| Silver | Not-null keys, valid ranges, allowed values, uniqueness, referential checks |
| Gold | Reconciliation with Silver, KPI sanity ranges, no duplicates at grain |

Decide **what happens on failure**:
- Row-level problem → quarantine the row.
- Batch-level problem (0 rows, 50% nulls) → stop and alert.
- Soft warning → log and continue.

Always record metrics so trends (for example a slowly rising null rate) are visible.

**Practical situation:** Silver rules: `order_id NOT NULL` (fail), `amount >= 0` (quarantine), `country IN (valid list)` (warn). Before Gold publishes, total revenue must match Silver within 0.1%.

## Simple Explanation

It is like quality checks in a factory: raw materials are checked at the gate, parts are checked during assembly, and the final product is checked before it goes to the shop.

## Why It Matters

Bad data reaching Gold damages trust quickly. Interviewers want a concrete quality strategy, not just 'we validate data'.

## How It Works Internally

1. Define rules per layer with owner and severity.
2. Run checks as part of each pipeline step.
3. Route failing rows to quarantine or fail the batch based on severity.
4. Write metrics (rule, passed, failed, run_id) to a DQ table.
5. Alert on failures and block Gold publishing for critical rules.

## Visual Explanation

```mermaid
flowchart LR
  B["Bronze"] --> Q1{"Arrival + parse checks"}
  Q1 -->|"pass"| S["Silver transform"]
  Q1 -->|"fail"| A1["Alert: missing / empty feed"]
  S --> Q2{"Row rules"}
  Q2 -->|"bad rows"| QT["Quarantine table"]
  Q2 -->|"good rows"| SV["Silver table"]
  SV --> Q3{"Reconcile + KPI sanity"}
  Q3 -->|"pass"| G["Publish Gold"]
  Q3 -->|"fail"| A2["Block publish + alert"]
  Q1 -.-> DQ["DQ metrics table"]
  Q2 -.-> DQ
  Q3 -.-> DQ
```

## Comparison Table

| Dimension | Example rule |
| --- | --- |
| Completeness | order_id is not null |
| Validity | amount >= 0; date is valid |
| Uniqueness | one row per order_id |
| Consistency | Gold revenue = Silver revenue |
| Freshness | latest event < 2 hours old |

## Real-World Example

A pharmacy chain's freshness check found that one region's feed had not arrived for 6 hours. The Gold refresh was blocked for that region and an alert went to the source team before store managers saw wrong stock levels.

## Python Syntax and Verified Output

```python
rows = [{"order_id": 1, "amount": 50}, {"order_id": None, "amount": 20},
        {"order_id": 3, "amount": -4}, {"order_id": 4, "amount": 70}]
rules = {
    "order_id_not_null": (lambda r: r["order_id"] is not None, "fail_batch_if_over_10pct"),
    "amount_non_negative": (lambda r: r["amount"] >= 0, "quarantine"),
}
metrics = []
for name, (check, action) in rules.items():
    failed = sum(1 for r in rows if not check(r))
    metrics.append({"rule": name, "failed": failed, "total": len(rows), "action": action})
for m in metrics:
    pct = 100 * m["failed"] / m["total"]
    print(f'{m["rule"]}: failed {m["failed"]}/{m["total"]} ({pct:.0f}%) -> {m["action"]}')
blocked = any(m["action"].startswith("fail") and m["failed"] / m["total"] > 0.10 for m in metrics)
print("block publish:", blocked)
```

```text
order_id_not_null: failed 1/4 (25%) -> fail_batch_if_over_10pct
amount_non_negative: failed 1/4 (25%) -> quarantine
block publish: True
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
-- Lakeflow / DLT expectations (declarative pipelines)
CREATE OR REFRESH STREAMING TABLE silver_orders (
  CONSTRAINT valid_id     EXPECT (order_id IS NOT NULL) ON VIOLATION FAIL UPDATE,
  CONSTRAINT valid_amount EXPECT (amount >= 0)          ON VIOLATION DROP ROW,
  CONSTRAINT known_country EXPECT (country IN ('IN','US','UK'))  -- warn only
) AS SELECT * FROM STREAM(bronze_orders);
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Only checking data in Gold, when the root cause is in Bronze or Silver.
- Dropping rows without counting or storing them.
- Having rules without owners, so alerts are ignored.

## Troubleshooting

If quality failures spike, check the DQ metrics table by rule and source, compare with the last good run, and inspect quarantine samples. Contact the source owner with examples. Do not loosen rules permanently just to make the pipeline pass.

## Interview Questions

### Q: How do you ensure data quality across Medallion layers?
> level: Basic | type: Scenario-based

Define rules per layer, check them in each pipeline step, quarantine bad rows, block Gold on critical failures, and log metrics.

### Q: Constraints vs expectations?
> level: Intermediate | type: Comparison

Delta CHECK constraints fail the whole write on violation; expectations (DLT/Lakeflow) can warn, drop rows or fail, and record metrics.

### Q: What is reconciliation?
> level: Intermediate | type: Definition

Comparing counts/sums between layers or with the source to detect loss or duplication.

### Q: How would you monitor freshness?
> level: Advanced | type: Scenario-based

Track max(event_ts) or last successful load time per table and alert when it exceeds the agreed SLA.

## Check Your Understanding

<details>
<summary>A rule fails for 40% of rows in a batch. Quarantine or stop?</summary>

**Answer:** Stop and alert, because a batch-level problem likely indicates a source or logic failure.

</details>

## Practice

1. Write five DQ rules for a Silver table with severity.
2. Create a DQ metrics table schema.
3. Design a Gold publish gate based on reconciliation.

## Summary

- Check quality at every layer, not just Gold.
- Severity decides warn, quarantine or stop.
- Log metrics and block Gold on critical failures.
