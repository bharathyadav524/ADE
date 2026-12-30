---
id: c23-t032
title: "Designing Silver"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, designing-silver]
objectives:
  - "Answer 'Designing Silver' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t031]
related: [c23-t031, c23-t033, c23-t034]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Designing Silver**

## Short Interview Definition

The Silver layer holds cleaned, validated, deduplicated and conformed data with enforced schemas, usually at entity level (one row per business key), ready for joins and analytics.

## Technical Definition

Silver transformations parse and cast types, standardize values (dates, currencies, codes), deduplicate by business key (latest by event time/sequence), apply data quality rules (constraints, expectations, quarantine tables), conform keys across sources, and handle PII (masking or tokenization). Loads are incremental and idempotent: streaming from Bronze with `foreachBatch` MERGE, CDF, or batch with watermarks. Silver tables have explicit schemas, NOT NULL/CHECK constraints, clustering on common filter/join keys, and often CDF enabled for Gold consumers.

## Detailed Explanation

Silver is where data becomes **trustworthy**. Typical Silver work:

- **Type casting:** `amount` string → DECIMAL(12,2).
- **Standardizing:** 'HYD', 'Hyderabad', 'hyderabad ' → 'Hyderabad'.
- **Deduplication:** keep one row per `order_id` (latest version).
- **Validation:** reject or quarantine bad rows (negative amounts, missing keys).
- **Conforming:** map customer IDs from CRM and billing to one key.
- **CDC apply:** MERGE changes from Bronze CDC events.

Silver should be reusable by many Gold use cases, so avoid report-specific logic here.

**Practical situation:** `silver.orders` reads new rows from `bronze.orders_raw`, casts and validates them, sends invalid rows to `silver.orders_quarantine`, and MERGEs valid rows by `order_id`.

## Simple Explanation

Silver is like the sorting room after the gate: parcels are checked, damaged ones are set aside, duplicates are removed and everything is labeled the same way.

## Why It Matters

Silver design decisions (keys, dedupe, quality rules, schema) affect every downstream report and model.

## How It Works Internally

1. Read new Bronze rows incrementally.
2. Parse, cast and standardize fields.
3. Validate: good rows continue, bad rows go to quarantine with a reason.
4. Deduplicate by business key using the latest event time/sequence.
5. MERGE into Silver; constraints enforce the contract.

## Visual Explanation

This diagram shows how **Designing Silver** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["sources"] --> B[("Bronze<br/>raw, append-only, replayable")]
  B --> S[("Silver<br/>cleaned, deduped, conformed")]
  S --> G[("Gold<br/>business aggregates, star schema")]
  G --> BI["Power BI"]
  G --> ML["ML features"]
```

## Comparison Table

| Aspect | Bronze | Silver |
| --- | --- | --- |
| Data | Raw as received | Cleaned, typed, deduplicated |
| Schema | Permissive | Enforced |
| Grain | One row per arrival | One row per business key (or event) |
| Write pattern | Append | MERGE / idempotent |
| Users | Engineers | Engineers, analysts, data scientists |

## Real-World Example

A healthcare company's Silver `patients` table combines records from two hospital systems, standardizes gender and date formats, masks Aadhaar numbers, and keeps one row per conformed `patient_key`.

## Python Syntax and Verified Output

```python
bronze = [
    {"order_id": "1", "city": " hyd ", "amount": "250", "ts": 1},
    {"order_id": "1", "city": "Hyderabad", "amount": "260", "ts": 2},
    {"order_id": "2", "city": "Pune", "amount": "-5", "ts": 1},
    {"order_id": None, "city": "Delhi", "amount": "90", "ts": 1},
]
CITY = {"hyd": "Hyderabad", "hyderabad": "Hyderabad", "pune": "Pune", "delhi": "Delhi"}
silver, quarantine = {}, []
for r in sorted(bronze, key=lambda r: r["ts"]):
    if not r["order_id"]:
        quarantine.append((r, "missing order_id")); continue
    amt = float(r["amount"])
    if amt < 0:
        quarantine.append((r, "negative amount")); continue
    silver[r["order_id"]] = {"city": CITY[r["city"].strip().lower()], "amount": amt}
print("silver:", silver)
print("quarantine reasons:", [q[1] for q in quarantine])
```

```text
silver: {'1': {'city': 'Hyderabad', 'amount': 260.0}}
quarantine reasons: ['negative amount', 'missing order_id']
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
CREATE TABLE IF NOT EXISTS main.silver.orders (
  order_id BIGINT NOT NULL, city STRING, amount DECIMAL(12,2), event_ts TIMESTAMP,
  CONSTRAINT amount_ok CHECK (amount >= 0)
) USING DELTA CLUSTER BY (order_id)
TBLPROPERTIES ('delta.enableChangeDataFeed' = 'true');
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Putting report-specific aggregations in Silver.
- Dropping bad rows silently instead of quarantining them with a reason.
- Deduplicating by arrival time instead of business event time or sequence.

## Troubleshooting

If Silver has duplicates, check the dedupe key and ordering column, and whether the load uses append instead of MERGE. If counts are lower than Bronze, check the quarantine table and quality rules. Reconcile: Bronze new rows = Silver changed rows + quarantined rows + known duplicates.

## Interview Questions

### Q: What is the Silver layer?
> level: Basic | type: Definition

The cleaned and validated layer: typed, standardized, deduplicated and conformed data with enforced schema.

### Q: How do you handle bad records in Silver?
> level: Intermediate | type: Scenario-based

Route them to a quarantine table with the failure reason (or use expectations), and monitor quarantine counts.

### Q: How do you load Silver incrementally?
> level: Intermediate | type: Scenario-based

Stream or batch from Bronze new data (Auto Loader, streaming, CDF), deduplicate per key and MERGE.

### Q: Silver vs Gold?
> level: Intermediate | type: Comparison

Silver is reusable, entity-level clean data; Gold is business-specific, often aggregated or modeled for reports and ML.

## Check Your Understanding

<details>
<summary>Two Bronze rows have the same order_id with event times 1 and 2. Which one goes to Silver?</summary>

**Answer:** The row with event time 2 (the latest).

</details>

## Practice

1. List the Silver rules for an orders feed.
2. Build a quarantine table and a reconciliation query.
3. Choose the business key and dedupe order for three entities.

## Summary

- Silver = clean, typed, deduplicated, conformed.
- Quarantine bad rows with reasons; never drop silently.
- Load incrementally with idempotent MERGE.
