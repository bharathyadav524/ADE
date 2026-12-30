---
id: c19-t011
title: "Merging and joining"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [python, data-engineering, merging-and-joining]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Understand relevant Python syntax and a practical scenario.
prerequisites: [c19-t010]
related: [c19-t012]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft with examples, pending full editorial and browser review.
---

## Interview Question

**Merging and joining**

## Short Interview Definition

Merging DataFrames combines records using matching keys and join semantics; validate key cardinality to prevent accidental row multiplication.

## Technical Definition

Merging DataFrames combines records using matching keys and join semantics; validate key cardinality to prevent accidental row multiplication.

## Detailed Explanation

Merging DataFrames combines records using matching keys and join semantics; validate key cardinality to prevent accidental row multiplication.

**Practical context:** Left-join orders with a customer lookup on customer_id.

## Simple Explanation

Left-join orders with a customer lookup on customer_id. The Python code or library performs a defined operation on records, files or services. Understanding its inputs and output makes the operation easier to troubleshoot.

## Why It Matters

Merging DataFrames combines records using matching keys and join semantics; validate key cardinality to prevent accidental row multiplication. Reliable data pipelines need repeatable results, input validation, clear error handling and secure access to sources.

## How It Works Internally

1. **Identify the input.** Determine the source records, file, DataFrame or API request.
2. **Apply the technique.** Merging DataFrames combines records using matching keys and join semantics; validate key cardinality to prevent accidental row multiplication.
3. **Observe the result.** Left-join orders with a customer lookup on customer_id.
4. **Validate.** Check row counts, types, duplicates, errors and whether retries are safe.

## Visual Explanation

Concept map for **Merging and joining**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Python for Data Engineering<br/>module: Pandas"] --> T(["Merging and joining"])
  T --> D["What it is<br/>Merging DataFrames combines<br/>records using matching keys and<br/>join semantics, validate key<br/>cardinality to prevent ..."]
  T --> W["Why it matters<br/>Merging DataFrames combines<br/>records using matching keys and<br/>join semantics, validate key ..."]
  D --> E["Real example<br/>Left-join orders with a customer<br/>lookup on customer_id."]
  D --> M["Watch out<br/>Ignoring input schema, missing<br/>fields or unexpected types."]
```

## Comparison Table

| Join | Result | Caution |
| --- | --- | --- |
| inner | Matching rows | Drops unmatched |
| left | All left rows | NULL right fields |
| outer | All rows | Potential duplicate keys |

## Real-World Example

Left-join orders with a customer lookup on customer_id.

## Python Syntax and Verified Output

```python
import pandas as pd
a=pd.DataFrame({"customer_id":[1,2],"amount":[20,30]})
b=pd.DataFrame({"customer_id":[1,2],"name":["Asha","Ravi"]})
print(a.merge(b,on="customer_id").name.tolist())
```

**Actual output (executed locally):**

```text
['Asha', 'Ravi']
```

## Common Mistakes

- Ignoring input schema, missing fields or unexpected types.
- Treating an illustrative local example as a tested cloud integration.
- Retrying a non-idempotent write without duplicate protection.

## Troubleshooting

Reproduce the problem with a small known dataset. Inspect source availability, parsing, schema, transformations, permissions and output counts. Separate malformed data from transient network or service errors.

## Interview Questions

### Q: Merging and joining
> level: Basic | type: Definition

Merging DataFrames combines records using matching keys and join semantics; validate key cardinality to prevent accidental row multiplication.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Left-join orders with a customer lookup on customer_id.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Merging DataFrames combines records using matching keys and join semantics; validate key cardinality to prevent accidental row multiplication. Check the expected records or operation against the example.

</details>

## Practice

1. Run or inspect the provided example and predict its result.
2. Change one input and explain the expected behavior.
3. Describe one data-quality check and one failure-handling step.

## Summary

- Merging DataFrames combines records using matching keys and join semantics; validate key cardinality to prevent accidental row multiplication.
- Left-join orders with a customer lookup on customer_id.
