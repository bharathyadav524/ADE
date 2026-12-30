---
id: c21-t030
title: "Apache Airflow concepts"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, apache-airflow-concepts]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t029]
related: [c21-t031]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Apache Airflow concepts**

## Short Interview Definition

Apache Airflow is a workflow orchestrator that defines DAGs in Python and schedules tasks through a scheduler, executor and metadata database.

## Technical Definition

Apache Airflow is a workflow orchestrator that defines DAGs in Python and schedules tasks through a scheduler, executor and metadata database.

## Detailed Explanation

Apache Airflow is a workflow orchestrator that defines DAGs in Python and schedules tasks through a scheduler, executor and metadata database.

**Practical situation:** An Airflow DAG runs daily extraction followed by validation.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, An Airflow DAG runs daily extraction followed by validation.

## Why It Matters

Apache Airflow is a workflow orchestrator that defines DAGs in Python and schedules tasks through a scheduler, executor and metadata database. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Apache Airflow is a workflow orchestrator that defines DAGs in Python and schedules tasks through a scheduler, executor and metadata database.
3. **Output.** An Airflow DAG runs daily extraction followed by validation.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

This diagram shows how **Apache Airflow concepts** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  A["extract_orders"] --> C["transform_sales"]
  B["extract_customers"] --> C
  C --> D["load_warehouse"]
  D --> E["refresh_dashboard"]
  C -.->|"fail: retry 3x with backoff, then alert"| C
```

## Real-World Example

An Airflow DAG runs daily extraction followed by validation.

## Platform Syntax Reference

```python
# Apache Airflow TaskFlow reference; requires a compatible Airflow installation
from datetime import datetime
from airflow.decorators import dag, task
@dag(schedule="@daily", start_date=datetime(2026, 1, 1), catchup=False)
def pipeline():
    @task
    def extract(): return 10
    @task
    def validate(n): assert n > 0
    validate(extract())
pipeline()
```

**Not executed:** Requires a configured external platform and version-specific verification.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Apache Airflow concepts
> level: Basic | type: Definition

Apache Airflow is a workflow orchestrator that defines DAGs in Python and schedules tasks through a scheduler, executor and metadata database.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

An Airflow DAG runs daily extraction followed by validation.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Apache Airflow is a workflow orchestrator that defines DAGs in Python and schedules tasks through a scheduler, executor and metadata database. **Example:** An Airflow DAG runs daily extraction followed by validation.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Apache Airflow is a workflow orchestrator that defines DAGs in Python and schedules tasks through a scheduler, executor and metadata database.
- An Airflow DAG runs daily extraction followed by validation.
