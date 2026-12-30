---
id: c19-t012
title: "Handling missing data"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [python, data-engineering, handling-missing-data]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Understand relevant Python syntax and a practical scenario.
prerequisites: [c19-t011]
related: [c19-t013]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft with examples, pending full editorial and browser review.
---

## Interview Question

**Handling missing data**

## Short Interview Definition

Missing data is represented by values such as NaN, None or pd.NA depending on dtype; isna, fillna and dropna support explicit missingness rules.

## Technical Definition

Missing data is represented by values such as NaN, None or pd.NA depending on dtype; isna, fillna and dropna support explicit missingness rules.

## Detailed Explanation

Missing data is represented by values such as NaN, None or pd.NA depending on dtype; isna, fillna and dropna support explicit missingness rules.

**Practical context:** Reject orders with missing order_id and replace optional comments with empty text.

## Simple Explanation

Reject orders with missing order_id and replace optional comments with empty text. The Python code or library performs a defined operation on records, files or services. Understanding its inputs and output makes the operation easier to troubleshoot.

## Why It Matters

Missing data is represented by values such as NaN, None or pd.NA depending on dtype; isna, fillna and dropna support explicit missingness rules. Reliable data pipelines need repeatable results, input validation, clear error handling and secure access to sources.

## How It Works Internally

1. **Identify the input.** Determine the source records, file, DataFrame or API request.
2. **Apply the technique.** Missing data is represented by values such as NaN, None or pd.NA depending on dtype; isna, fillna and dropna support explicit missingness rules.
3. **Observe the result.** Reject orders with missing order_id and replace optional comments with empty text.
4. **Validate.** Check row counts, types, duplicates, errors and whether retries are safe.

## Comparison Table

| Method | Behavior |
| --- | --- |
| isna | Detect missing |
| fillna | Replace missing |
| dropna | Remove rows/columns |

## Visual Explanation

Concept map for **Handling missing data**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Python for Data Engineering<br/>module: Pandas"] --> T(["Handling missing data"])
  T --> D["What it is<br/>Missing data is represented by<br/>values such as NaN, None or pd.NA<br/>depending on dtype, isna, fillna<br/>and dropna support ..."]
  T --> W["Why it matters<br/>Missing data is represented by<br/>values such as NaN, None or pd.NA<br/>depending on dtype, isna, fillna<br/>..."]
  D --> E["Real example<br/>Reject orders with missing<br/>order_id and replace optional<br/>comments with empty text."]
  D --> M["Watch out<br/>Ignoring input schema, missing<br/>fields or unexpected types."]
```

## Real-World Example

Reject orders with missing order_id and replace optional comments with empty text.

## Python Syntax and Verified Output

```python
import pandas as pd
df=pd.DataFrame({"id":[1,None,3]})
print(int(df.id.isna().sum()))
```

**Actual output (executed locally):**

```text
1
```

## Common Mistakes

- Ignoring input schema, missing fields or unexpected types.
- Treating an illustrative local example as a tested cloud integration.
- Retrying a non-idempotent write without duplicate protection.

## Troubleshooting

Reproduce the problem with a small known dataset. Inspect source availability, parsing, schema, transformations, permissions and output counts. Separate malformed data from transient network or service errors.

## Interview Questions

### Q: Handling missing data
> level: Basic | type: Definition

Missing data is represented by values such as NaN, None or pd.NA depending on dtype; isna, fillna and dropna support explicit missingness rules.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Reject orders with missing order_id and replace optional comments with empty text.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Missing data is represented by values such as NaN, None or pd.NA depending on dtype; isna, fillna and dropna support explicit missingness rules. Check the expected records or operation against the example.

</details>

## Practice

1. Run or inspect the provided example and predict its result.
2. Change one input and explain the expected behavior.
3. Describe one data-quality check and one failure-handling step.

## Summary

- Missing data is represented by values such as NaN, None or pd.NA depending on dtype; isna, fillna and dropna support explicit missingness rules.
- Reject orders with missing order_id and replace optional comments with empty text.
