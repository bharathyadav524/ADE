---
id: c19-t036
title: "Unit testing data code"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [python, data-engineering, unit-testing-data-code]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Understand relevant Python syntax and a practical scenario.
prerequisites: [c19-t035]
related: [c19-t037]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft with examples, pending full editorial and browser review.
---

## Interview Question

**Unit testing data code**

## Short Interview Definition

Unit tests validate individual transformation or validation functions with controlled inputs and expected outputs, independent of external services.

## Technical Definition

Unit tests validate individual transformation or validation functions with controlled inputs and expected outputs, independent of external services.

## Detailed Explanation

Unit tests validate individual transformation or validation functions with controlled inputs and expected outputs, independent of external services.

**Practical context:** Assert that duplicate order IDs are rejected and totals are calculated correctly.

## Simple Explanation

Assert that duplicate order IDs are rejected and totals are calculated correctly. The Python code or library performs a defined operation on records, files or services. Understanding its inputs and output makes the operation easier to troubleshoot.

## Why It Matters

Unit tests validate individual transformation or validation functions with controlled inputs and expected outputs, independent of external services. Reliable data pipelines need repeatable results, input validation, clear error handling and secure access to sources.

## How It Works Internally

1. **Identify the input.** Determine the source records, file, DataFrame or API request.
2. **Apply the technique.** Unit tests validate individual transformation or validation functions with controlled inputs and expected outputs, independent of external services.
3. **Observe the result.** Assert that duplicate order IDs are rejected and totals are calculated correctly.
4. **Validate.** Check row counts, types, duplicates, errors and whether retries are safe.

## Visual Explanation

This diagram shows how **Unit testing data code** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  E2E["End-to-end tests<br/>few, slow, full system"] --> INT["Integration tests<br/>components together"]
  INT --> UNIT["Unit tests<br/>many, fast, one function"]
```

## Real-World Example

Assert that duplicate order IDs are rejected and totals are calculated correctly.

## Python Syntax and Verified Output

```python
def total(rows):return sum(rows)
assert total([1,2])==3
print("test passed")
```

**Actual output (executed locally):**

```text
test passed
```

## Common Mistakes

- Ignoring input schema, missing fields or unexpected types.
- Treating an illustrative local example as a tested cloud integration.
- Retrying a non-idempotent write without duplicate protection.

## Troubleshooting

Reproduce the problem with a small known dataset. Inspect source availability, parsing, schema, transformations, permissions and output counts. Separate malformed data from transient network or service errors.

## Interview Questions

### Q: Unit testing data code
> level: Basic | type: Definition

Unit tests validate individual transformation or validation functions with controlled inputs and expected outputs, independent of external services.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Assert that duplicate order IDs are rejected and totals are calculated correctly.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Unit tests validate individual transformation or validation functions with controlled inputs and expected outputs, independent of external services. Check the expected records or operation against the example.

</details>

## Practice

1. Run or inspect the provided example and predict its result.
2. Change one input and explain the expected behavior.
3. Describe one data-quality check and one failure-handling step.

## Summary

- Unit tests validate individual transformation or validation functions with controlled inputs and expected outputs, independent of external services.
- Assert that duplicate order IDs are rejected and totals are calculated correctly.
