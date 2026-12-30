---
id: c17-t033
title: "What is the Medallion architecture?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, what-is-the-medallion-architecture]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t032]
related: [c17-t034]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**What is the Medallion architecture?**

## Technical Definition

Medallion architecture organizes data into Bronze raw, Silver validated and Gold business-ready layers.

## Detailed Explanation

Bronze preserves ingestion; Silver enforces types, deduplicates and standardizes; Gold aggregates or models for consumers.

**How the concept is applied:** Bronze has 3 orders including a duplicate, Silver keeps 2 unique orders, Gold totals revenue.

## Simple Explanation

Bronze has 3 orders including a duplicate, Silver keeps 2 unique orders, Gold totals revenue. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

Medallion architecture organizes data into Bronze raw, Silver validated and Gold business-ready layers. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** Bronze has 3 orders including a duplicate, Silver keeps 2 unique orders, Gold totals revenue.
2. **Mechanism:** Bronze preserves ingestion; Silver enforces types, deduplicates and standardizes; Gold aggregates or models for consumers.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Visual Explanation

This diagram shows how **What is the Medallion architecture?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["sources"] --> B[("Bronze<br/>raw, append-only, replayable")]
  B --> S[("Silver<br/>cleaned, deduped, conformed")]
  S --> G[("Gold<br/>business aggregates, star schema")]
  G --> BI["Power BI"]
  G --> ML["ML features"]
```

## Comparison Table

| Layer | Purpose | Example |
| --- | --- | --- |
| Bronze | Source-fidelity records | Raw JSON |
| Silver | Validated, typed, deduplicated | Unique orders |
| Gold | Business-ready aggregates | Daily revenue |

## Real-World Example

Bronze has 3 orders including a duplicate, Silver keeps 2 unique orders, Gold totals revenue.

## Practical Syntax and Verified Output

```python
bronze=[{"id":1,"amount":"50"},{"id":1,"amount":"50"},{"id":2,"amount":"20"}]
silver={r["id"]:int(r["amount"]) for r in bronze}
print("bronze",len(bronze),"silver",len(silver),"gold",sum(silver.values()))
```

**Executed output:**

```text
bronze 3 silver 2 gold 70
```

## Platform-Specific Syntax Reference

```python
# Databricks PySpark + Delta, illustrative
bronze = spark.read.format("json").load("/mnt/bronze/orders")
silver = bronze.dropDuplicates(["order_id"]).withColumn("amount", F.col("amount").cast("int"))
silver.write.format("delta").mode("overwrite").save("/mnt/silver/orders")
gold = silver.groupBy("customer_id").agg(F.sum("amount").alias("revenue"))
```

**Environment requirement:** Requires Spark session, pyspark.sql.functions as F, and real data; not executed.

## Common Mistakes

- Assuming that moving records guarantees their accuracy or completeness.
- Ignoring schema evolution, retries or duplicate records.
- Confusing a conceptual architecture with a particular product implementation.

## Troubleshooting

Start with the input and expected output in this lesson. Inspect record counts, schema, relevant keys, permissions and logs. Test the transformation or retrieval step on a small dataset, then rerun safely after identifying the cause.

## Interview Questions

### Q: What is the Medallion architecture?
> level: Basic | type: Definition

Medallion architecture organizes data into Bronze raw, Silver validated and Gold business-ready layers.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Bronze preserves ingestion; Silver enforces types, deduplicates and standardizes; Gold aggregates or models for consumers.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

Bronze has 3 orders including a duplicate, Silver keeps 2 unique orders, Gold totals revenue.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** Medallion architecture organizes data into Bronze raw, Silver validated and Gold business-ready layers. **Example:** Bronze has 3 orders including a duplicate, Silver keeps 2 unique orders, Gold totals revenue.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- Medallion architecture organizes data into Bronze raw, Silver validated and Gold business-ready layers.
- Bronze preserves ingestion; Silver enforces types, deduplicates and standardizes; Gold aggregates or models for consumers.
