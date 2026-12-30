---
id: c17-t043
title: "What are dependencies and retries?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, what-are-dependencies-and-retries]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t042]
related: [c17-t044]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**What are dependencies and retries?**

## Technical Definition

Dependencies are prerequisites between tasks; retries reattempt failures under a bounded policy.

## Detailed Explanation

A scheduler checks upstream success, then retries transient failures with backoff.

**How the concept is applied:** Retry a timed-out read-only API call, but prevent duplicate writes using stable keys.

## Simple Explanation

Retry a timed-out read-only API call, but prevent duplicate writes using stable keys. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

Dependencies are prerequisites between tasks; retries reattempt failures under a bounded policy. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** Retry a timed-out read-only API call, but prevent duplicate writes using stable keys.
2. **Mechanism:** A scheduler checks upstream success, then retries transient failures with backoff.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Worked Example Table

| Input or component | Operation | Result |
|---|---|---|
| What are dependencies and retries? | A scheduler checks upstream success, then retries transient failures with backoff. | Retry a timed-out read-only API call, but prevent duplicate writes using stable keys. |

## Visual Explanation

This diagram shows how **What are dependencies and retries?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  A["extract_orders"] --> C["transform_sales"]
  B["extract_customers"] --> C
  C --> D["load_warehouse"]
  D --> E["refresh_dashboard"]
  C -.->|"fail: retry 3x with backoff, then alert"| C
```

## Real-World Example

Retry a timed-out read-only API call, but prevent duplicate writes using stable keys.

## Practical Syntax and Verified Output

```python
attempts=3
print(list(range(1,attempts+1)))
```

**Executed output:**

```text
[1, 2, 3]
```

## Common Mistakes

- Assuming that moving records guarantees their accuracy or completeness.
- Ignoring schema evolution, retries or duplicate records.
- Confusing a conceptual architecture with a particular product implementation.

## Troubleshooting

Start with the input and expected output in this lesson. Inspect record counts, schema, relevant keys, permissions and logs. Test the transformation or retrieval step on a small dataset, then rerun safely after identifying the cause.

## Interview Questions

### Q: What are dependencies and retries?
> level: Basic | type: Definition

Dependencies are prerequisites between tasks; retries reattempt failures under a bounded policy.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

A scheduler checks upstream success, then retries transient failures with backoff.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

Retry a timed-out read-only API call, but prevent duplicate writes using stable keys.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** Dependencies are prerequisites between tasks; retries reattempt failures under a bounded policy. **Example:** Retry a timed-out read-only API call, but prevent duplicate writes using stable keys.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- Dependencies are prerequisites between tasks; retries reattempt failures under a bounded policy.
- A scheduler checks upstream success, then retries transient failures with backoff.
