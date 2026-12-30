---
id: c17-t044
title: "Cloud data platforms (Azure, AWS, GCP)"
status: review
sample: false
difficulty: Intermediate
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, cloud-data-platforms-azure-aws-gcp]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t043]
related: [c17-t045]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**Cloud data platforms (Azure, AWS, GCP)**

## Technical Definition

Cloud data platforms provide managed storage, compute, orchestration and analytics services with differing capabilities across providers.

## Detailed Explanation

Azure, AWS and GCP offer separate object storage, compute and integration services that can be combined.

**How the concept is applied:** Azure uses ADLS Gen2 and ADF; AWS uses S3 and Glue; GCP uses Cloud Storage and Dataflow.

## Simple Explanation

Azure uses ADLS Gen2 and ADF; AWS uses S3 and Glue; GCP uses Cloud Storage and Dataflow. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

Cloud data platforms provide managed storage, compute, orchestration and analytics services with differing capabilities across providers. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** Azure uses ADLS Gen2 and ADF; AWS uses S3 and Glue; GCP uses Cloud Storage and Dataflow.
2. **Mechanism:** Azure, AWS and GCP offer separate object storage, compute and integration services that can be combined.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Visual Explanation

Concept map for **Cloud data platforms (Azure, AWS, GCP)**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Engineering Fundamentals<br/>module: Data Engineering Tools Landscape"] --> T(["Cloud data platforms (Azure,<br/>AWS, GCP)"])
  T --> D["What it is<br/>Cloud data platforms provide<br/>managed storage, compute,<br/>orchestration and analytics<br/>services with differing<br/>capabilities ..."]
  T --> W["Why it matters<br/>Cloud data platforms provide<br/>managed storage, compute,<br/>orchestration and analytics<br/>services with ..."]
  D --> E["Real example<br/>Azure uses ADLS Gen2 and ADF, AWS<br/>uses S3 and Glue, GCP uses Cloud<br/>Storage and Dataflow."]
  D --> M["Watch out<br/>Assuming that moving records<br/>guarantees their accuracy or<br/>completeness."]
```

## Comparison Table

| Cloud | Object storage | Example integration |
| --- | --- | --- |
| Azure | ADLS Gen2 | Data Factory |
| AWS | S3 | Glue |
| GCP | Cloud Storage | Dataflow |

## Real-World Example

Azure uses ADLS Gen2 and ADF; AWS uses S3 and Glue; GCP uses Cloud Storage and Dataflow.

## Platform-Specific Syntax Reference

```python
# Requires a SparkSession named spark
from pyspark.sql import functions as F
orders = spark.read.parquet("/data/orders")
orders.groupBy("customer_id").agg(F.sum("amount").alias("revenue")).show()
```

**Environment requirement:** Requires PySpark and real Parquet data; not executed.

## Common Mistakes

- Assuming that moving records guarantees their accuracy or completeness.
- Ignoring schema evolution, retries or duplicate records.
- Confusing a conceptual architecture with a particular product implementation.

## Troubleshooting

Start with the input and expected output in this lesson. Inspect record counts, schema, relevant keys, permissions and logs. Test the transformation or retrieval step on a small dataset, then rerun safely after identifying the cause.

## Interview Questions

### Q: Cloud data platforms (Azure, AWS, GCP)
> level: Basic | type: Definition

Cloud data platforms provide managed storage, compute, orchestration and analytics services with differing capabilities across providers.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Azure, AWS and GCP offer separate object storage, compute and integration services that can be combined.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

Azure uses ADLS Gen2 and ADF; AWS uses S3 and Glue; GCP uses Cloud Storage and Dataflow.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** Cloud data platforms provide managed storage, compute, orchestration and analytics services with differing capabilities across providers. **Example:** Azure uses ADLS Gen2 and ADF; AWS uses S3 and Glue; GCP uses Cloud Storage and Dataflow.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- Cloud data platforms provide managed storage, compute, orchestration and analytics services with differing capabilities across providers.
- Azure, AWS and GCP offer separate object storage, compute and integration services that can be combined.
