---
id: c19-t007
title: "Reading data (CSV, JSON, Parquet, SQL)"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [python, data-engineering, reading-data-csv-json-parquet-sql]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Understand relevant Python syntax and a practical scenario.
prerequisites: [c19-t006]
related: [c19-t008]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft with examples, pending full editorial and browser review.
---

## Interview Question

**Reading data (CSV, JSON, Parquet, SQL)**

## Short Interview Definition

Pandas provides read_csv, read_json, read_parquet and read_sql to load common sources into DataFrames; optional engines and credentials may be required.

## Technical Definition

Pandas provides read_csv, read_json, read_parquet and read_sql to load common sources into DataFrames; optional engines and credentials may be required.

## Detailed Explanation

Pandas provides read_csv, read_json, read_parquet and read_sql to load common sources into DataFrames; optional engines and credentials may be required.

**Practical context:** Read a CSV from disk or a SQL query into a DataFrame.

## Simple Explanation

Read a CSV from disk or a SQL query into a DataFrame. The Python code or library performs a defined operation on records, files or services. Understanding its inputs and output makes the operation easier to troubleshoot.

## Why It Matters

Pandas provides read_csv, read_json, read_parquet and read_sql to load common sources into DataFrames; optional engines and credentials may be required. Reliable data pipelines need repeatable results, input validation, clear error handling and secure access to sources.

## How It Works Internally

1. **Identify the input.** Determine the source records, file, DataFrame or API request.
2. **Apply the technique.** Pandas provides read_csv, read_json, read_parquet and read_sql to load common sources into DataFrames; optional engines and credentials may be required.
3. **Observe the result.** Read a CSV from disk or a SQL query into a DataFrame.
4. **Validate.** Check row counts, types, duplicates, errors and whether retries are safe.

## Visual Explanation

This diagram shows how **Reading data (CSV, JSON, Parquet, SQL)** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph ROW["Row-based (CSV, Avro)"]
    R1["1, Asha, 500"]
    R2["2, Ravi, 300"]
  end
  subgraph COL["Columnar (Parquet, ORC)"]
    C1["id: 1, 2"]
    C2["name: Asha, Ravi"]
    C3["amount: 500, 300"]
  end
  Q["SUM(amount)"] -->|"reads only amount column"| C3
```

## Comparison Table

| Reader | Input | Requirement |
| --- | --- | --- |
| read_csv | Delimited text | Encoding and quoting |
| read_json | JSON records | Nested schema handling |
| read_parquet | Columnar file | PyArrow/fastparquet |
| read_sql | Database query | Connection and dialect |

## Real-World Example

Read a CSV from disk or a SQL query into a DataFrame.

## Python Syntax and Verified Output

```python
import pandas as pd,io
df=pd.read_csv(io.StringIO("id,amount\n1,10\n2,20"))
print(df["amount"].sum())
```

**Actual output (executed locally):**

```text
30
```

## Common Mistakes

- Ignoring input schema, missing fields or unexpected types.
- Treating an illustrative local example as a tested cloud integration.
- Retrying a non-idempotent write without duplicate protection.

## Troubleshooting

Reproduce the problem with a small known dataset. Inspect source availability, parsing, schema, transformations, permissions and output counts. Separate malformed data from transient network or service errors.

## Interview Questions

### Q: Reading data (CSV, JSON, Parquet, SQL)
> level: Basic | type: Definition

Pandas provides read_csv, read_json, read_parquet and read_sql to load common sources into DataFrames; optional engines and credentials may be required.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Read a CSV from disk or a SQL query into a DataFrame.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Pandas provides read_csv, read_json, read_parquet and read_sql to load common sources into DataFrames; optional engines and credentials may be required. Check the expected records or operation against the example.

</details>

## Practice

1. Run or inspect the provided example and predict its result.
2. Change one input and explain the expected behavior.
3. Describe one data-quality check and one failure-handling step.

## Summary

- Pandas provides read_csv, read_json, read_parquet and read_sql to load common sources into DataFrames; optional engines and credentials may be required.
- Read a CSV from disk or a SQL query into a DataFrame.
