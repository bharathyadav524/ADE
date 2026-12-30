---
id: c19-t016
title: "Working with JSON and nested data"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [python, data-engineering, working-with-json-and-nested-data]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Understand relevant Python syntax and a practical scenario.
prerequisites: [c19-t015]
related: [c19-t017]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft with examples, pending full editorial and browser review.
---

## Interview Question

**Working with JSON and nested data**

## Short Interview Definition

Nested JSON contains objects and arrays inside records; Python json and pandas.json_normalize can parse or flatten structures with explicit schema handling.

## Technical Definition

Nested JSON contains objects and arrays inside records; Python json and pandas.json_normalize can parse or flatten structures with explicit schema handling.

## Detailed Explanation

Nested JSON contains objects and arrays inside records; Python json and pandas.json_normalize can parse or flatten structures with explicit schema handling.

**Practical context:** Extract customer.city from a nested order event.

## Simple Explanation

Extract customer.city from a nested order event. The Python code or library performs a defined operation on records, files or services. Understanding its inputs and output makes the operation easier to troubleshoot.

## Why It Matters

Nested JSON contains objects and arrays inside records; Python json and pandas.json_normalize can parse or flatten structures with explicit schema handling. Reliable data pipelines need repeatable results, input validation, clear error handling and secure access to sources.

## How It Works Internally

1. **Identify the input.** Determine the source records, file, DataFrame or API request.
2. **Apply the technique.** Nested JSON contains objects and arrays inside records; Python json and pandas.json_normalize can parse or flatten structures with explicit schema handling.
3. **Observe the result.** Extract customer.city from a nested order event.
4. **Validate.** Check row counts, types, duplicates, errors and whether retries are safe.

## Visual Explanation

This diagram shows how **Working with JSON and nested data** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  F1[("orders.csv")] --> R["read: csv / pandas.read_csv"]
  F2[("events.json")] --> R2["read: json.load"]
  F3[("sales.parquet")] --> R3["read: pandas.read_parquet"]
  R --> DF["Python objects / DataFrame"]
  R2 --> DF
  R3 --> DF
  DF --> W["write: to_csv / to_parquet"]
```

## Real-World Example

Extract customer.city from a nested order event.

## Python Syntax and Verified Output

```python
import json
a=json.loads('{"customer":{"city":"Hyderabad"}}')
print(a["customer"]["city"])
```

**Actual output (executed locally):**

```text
Hyderabad
```

## Common Mistakes

- Ignoring input schema, missing fields or unexpected types.
- Treating an illustrative local example as a tested cloud integration.
- Retrying a non-idempotent write without duplicate protection.

## Troubleshooting

Reproduce the problem with a small known dataset. Inspect source availability, parsing, schema, transformations, permissions and output counts. Separate malformed data from transient network or service errors.

## Interview Questions

### Q: Working with JSON and nested data
> level: Basic | type: Definition

Nested JSON contains objects and arrays inside records; Python json and pandas.json_normalize can parse or flatten structures with explicit schema handling.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Extract customer.city from a nested order event.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Nested JSON contains objects and arrays inside records; Python json and pandas.json_normalize can parse or flatten structures with explicit schema handling. Check the expected records or operation against the example.

</details>

## Practice

1. Run or inspect the provided example and predict its result.
2. Change one input and explain the expected behavior.
3. Describe one data-quality check and one failure-handling step.

## Summary

- Nested JSON contains objects and arrays inside records; Python json and pandas.json_normalize can parse or flatten structures with explicit schema handling.
- Extract customer.city from a nested order event.
