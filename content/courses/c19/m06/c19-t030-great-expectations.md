---
id: c19-t030
title: "Great Expectations"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [python, data-engineering, great-expectations]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Understand relevant Python syntax and a practical scenario.
prerequisites: [c19-t029]
related: [c19-t031]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft with examples, pending full editorial and browser review.
---

## Interview Question

**Great Expectations**

## Short Interview Definition

Great Expectations is a data-quality framework for expressing expectations, validating batches and reporting data-quality results; APIs vary by release.

## Technical Definition

Great Expectations is a data-quality framework for expressing expectations, validating batches and reporting data-quality results; APIs vary by release.

## Detailed Explanation

Great Expectations is a data-quality framework for expressing expectations, validating batches and reporting data-quality results; APIs vary by release.

**Practical context:** Check that order_id is never null and amount is nonnegative.

## Simple Explanation

Check that order_id is never null and amount is nonnegative. The Python code or library performs a defined operation on records, files or services. Understanding its inputs and output makes the operation easier to troubleshoot.

## Why It Matters

Great Expectations is a data-quality framework for expressing expectations, validating batches and reporting data-quality results; APIs vary by release. Reliable data pipelines need repeatable results, input validation, clear error handling and secure access to sources.

## How It Works Internally

1. **Identify the input.** Determine the source records, file, DataFrame or API request.
2. **Apply the technique.** Great Expectations is a data-quality framework for expressing expectations, validating batches and reporting data-quality results; APIs vary by release.
3. **Observe the result.** Check that order_id is never null and amount is nonnegative.
4. **Validate.** Check row counts, types, duplicates, errors and whether retries are safe.

## Visual Explanation

This diagram shows how **Great Expectations** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  B[("incoming batch")] --> R["rules: not null, unique, range, freshness, referential"]
  R --> Q{"critical rule failed?"}
  Q -->|"no"| PUB[("publish to Silver/Gold")]
  Q -->|"yes"| QR[("quarantine table")] --> AL["alert data owner"]
```

## Real-World Example

Check that order_id is never null and amount is nonnegative.

## Python Syntax and Verified Output

```python
def check_ids(rows):return all(r.get("id") is not None for r in rows)
print(check_ids([{"id":1},{"id":2}]))
```

**Actual output (executed locally):**

```text
True
```

## Platform-Specific Syntax Reference

```python
# Great Expectations API varies by version; conceptual pattern
# Create a Data Source and Data Asset, configure an Expectation Suite,
# run a Validation Definition, and inspect the validation results.
```

**Not executed:** Requires the relevant SDK, credentials, external service and version-specific verification. Never put secrets in public source code.

## Common Mistakes

- Ignoring input schema, missing fields or unexpected types.
- Treating an illustrative local example as a tested cloud integration.
- Retrying a non-idempotent write without duplicate protection.

## Troubleshooting

Reproduce the problem with a small known dataset. Inspect source availability, parsing, schema, transformations, permissions and output counts. Separate malformed data from transient network or service errors.

## Interview Questions

### Q: Great Expectations
> level: Basic | type: Definition

Great Expectations is a data-quality framework for expressing expectations, validating batches and reporting data-quality results; APIs vary by release.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Check that order_id is never null and amount is nonnegative.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Great Expectations is a data-quality framework for expressing expectations, validating batches and reporting data-quality results; APIs vary by release. Check the expected records or operation against the example.

</details>

## Practice

1. Run or inspect the provided example and predict its result.
2. Change one input and explain the expected behavior.
3. Describe one data-quality check and one failure-handling step.

## Summary

- Great Expectations is a data-quality framework for expressing expectations, validating batches and reporting data-quality results; APIs vary by release.
- Check that order_id is never null and amount is nonnegative.
