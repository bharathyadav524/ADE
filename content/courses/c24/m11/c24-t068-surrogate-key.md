---
id: c24-t068
title: "Surrogate key"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, surrogate-key]
objectives:
  - "'Surrogate key' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t067]
related: [c24-t069]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Surrogate key**

## Short Interview Definition

Surrogate Key adds an incrementing number column, often for dimension keys.

## Technical Definition

Key column name and start value. Values are unique within the run only; to continue from the existing max, add the max from the target (e.g., via cached lookup/join).

## Detailed Explanation

Used in SCD dimension loads.

## Simple Explanation

Giving token numbers in a queue.

## Why It Matters

Dimension modeling question.

## How It Works Internally

1. Add surrogate key.
2. Get target max.
3. Add max to key.

## Visual Explanation

This diagram shows how **Surrogate key** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["source customer_code 'C-042'"] --> DIM["DIM_CUSTOMER<br/>customer_sk 9001 (surrogate)<br/>customer_code C-042 (business key)"]
  DIM --> F["FACT uses customer_sk 9001"]
```

## Real-World Example

New customers continue keys from 10,501.

## Platform Syntax Reference

```text
customer_sk = customer_sk + maxKeyCache#outputs()[1].max_sk
```

**Not executed:** Data flow expression / reference, not executable alone.

## Common Mistakes

- Restarting keys at 1 each run (duplicates).
- Using surrogate key as business key.

## Troubleshooting

Duplicate keys in dimension → add existing max offset.

## Interview Questions

### Q: What is Surrogate Key transformation?
> level: Basic | type: Definition

Adds sequential key values.

### Q: How to continue from existing max?
> level: Advanced | type: Scenario-based

Add target max via cache sink/lookup.

### Q: Surrogate vs business key?
> level: Basic | type: Comparison

Surrogate = system-generated; business = from source.

## Check Your Understanding

<details>
<summary>Are keys unique across runs by default?</summary>

**Answer:** No.

</details>

## Practice

1. Generate keys continuing from max.

## Summary

- Sequential keys.
- Add existing max.
- For dimensions.
