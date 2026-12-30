---
id: c17-t040
title: "What is a DAG?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, what-is-a-dag]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t039]
related: [c17-t041]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**What is a DAG?**

## Technical Definition

A directed acyclic graph (DAG) represents tasks as nodes and directed dependencies without cycles.

## Detailed Explanation

A scheduler topologically orders dependent tasks while running independent branches in parallel.

**How the concept is applied:** Extract orders and customers in parallel, then join after both complete.

## Simple Explanation

Extract orders and customers in parallel, then join after both complete. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

A directed acyclic graph (DAG) represents tasks as nodes and directed dependencies without cycles. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** Extract orders and customers in parallel, then join after both complete.
2. **Mechanism:** A scheduler topologically orders dependent tasks while running independent branches in parallel.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Visual Explanation

This diagram shows how **What is a DAG?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  A["extract_orders"] --> C["transform_sales"]
  B["extract_customers"] --> C
  C --> D["load_warehouse"]
  D --> E["refresh_dashboard"]
  C -.->|"fail: retry 3x with backoff, then alert"| C
```

## Worked Example Table

| Input or component | Operation | Result |
|---|---|---|
| What is a DAG? | A scheduler topologically orders dependent tasks while running independent branches in parallel. | Extract orders and customers in parallel, then join after both complete. |

## Real-World Example

Extract orders and customers in parallel, then join after both complete.

## Platform-Specific Syntax Reference

```python
# Requires Apache Airflow 2.x/3.x compatible TaskFlow API
from datetime import datetime
from airflow.decorators import dag, task
@dag(schedule="@daily", start_date=datetime(2026, 1, 1), catchup=False)
def orders_pipeline():
    @task
    def ingest(): return 10
    @task
    def validate(count): assert count > 0
    validate(ingest())
orders_pipeline()
```

**Environment requirement:** Airflow TaskFlow reference; not executed. Confirm syntax for your installed version.

## Common Mistakes

- Assuming that moving records guarantees their accuracy or completeness.
- Ignoring schema evolution, retries or duplicate records.
- Confusing a conceptual architecture with a particular product implementation.

## Troubleshooting

Start with the input and expected output in this lesson. Inspect record counts, schema, relevant keys, permissions and logs. Test the transformation or retrieval step on a small dataset, then rerun safely after identifying the cause.

## Interview Questions

### Q: What is a DAG?
> level: Basic | type: Definition

A directed acyclic graph (DAG) represents tasks as nodes and directed dependencies without cycles.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

A scheduler topologically orders dependent tasks while running independent branches in parallel.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

Extract orders and customers in parallel, then join after both complete.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** A directed acyclic graph (DAG) represents tasks as nodes and directed dependencies without cycles. **Example:** Extract orders and customers in parallel, then join after both complete.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- A directed acyclic graph (DAG) represents tasks as nodes and directed dependencies without cycles.
- A scheduler topologically orders dependent tasks while running independent branches in parallel.
