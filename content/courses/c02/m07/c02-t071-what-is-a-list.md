---
id: c02-t071
title: "What is a list?"
status: published
sample: false
difficulty: Intermediate
version: 1.0.0
updated: 2026-12-09
tags: [python, what-is-a-list, lists]
objectives:
  - Explain "What is a list?" in simple English.
  - Identify the role of this concept in a working Python program.
prerequisites: [c02-t070]
related: [c02-t072]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Reviewed demonstration lesson with a tested code example.
---

## Interview Question

**What is a list?**

## Technical Definition

A Python list is a mutable, ordered sequence storing references to objects. It supports indexing, slicing and in-place changes; its dynamic-array implementation makes indexing efficient and appending typically amortized constant time.

## Simple Explanation

Use lists for collections whose items may be added, removed or replaced. Think of the everyday scenario of storing order amounts in an ordered sequence. Focus on what the input looks like, which Python feature handles it, and how the result changes.

## Why It Matters

Use lists for collections whose items may be added, removed or replaced.

## How It Works Internally

1. **Identify the input:** In the scenario, storing order amounts in an ordered sequence.
2. **Follow the mechanism:** Indexing starts at zero, and append typically has amortized constant time complexity.
3. **Observe the output:** The program produces a value, change in state, or effect depending on the operation.
4. **Check the rule:** A list is mutable and preserves element order.

## Visual Explanation

This diagram shows how **What is a list?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  L["nums = [5, 8, 2]<br/>ordered, mutable, allows duplicates"] --> A["append(9) O(1)<br/>[5, 8, 2, 9]"]
  L --> I["insert(0, 1) O(n)<br/>shifts elements"]
  L --> G["nums[1] O(1) -> 8"]
  L --> S["sort() O(n log n)"]
```

## Real-World Example

A developer is storing order amounts in an ordered sequence. The program must follow Python's actual rules for this operation. Use lists for collections whose items may be added, removed or replaced. Indexing starts at zero, and append typically has amortized constant time complexity.

## Comparisons

**Important boundary:** A list is mutable and preserves element order. Do not assume the behavior is identical across Python implementations, data types or workloads.

## Syntax and Practical Example

```python
items = [1, 2]
items.append(3)
print(items)
```

## Verified Output

```text
[1, 2, 3]
```

## Common Mistakes

A frequent mistake is assuming that the surface syntax fully explains runtime behavior. A list is mutable and preserves element order. Always check the actual type, value, input constraints and exception behavior rather than memorizing a label.

## Troubleshooting

If the example behaves unexpectedly, reproduce the input, inspect the type and value, read the exception traceback if one appears, and isolate the smallest expression that fails. For performance questions, measure first and compare alternatives on representative inputs.

## Interview Questions

### Q: What is a list?
> level: Basic | type: Definition | exp: Fresher

A list is a mutable ordered Python sequence that stores references to objects.

### Q: Explain the internal mechanism behind what is a list.
> level: Intermediate | type: Internal working | exp: 1–2 years

Indexing starts at zero, and append typically has amortized constant time complexity.

### Q: When would you use this in a real Python application?
> level: Advanced | type: Scenario-based | exp: 3–4 years

When storing order amounts in an ordered sequence, the choice matters because a list is mutable and preserves element order. Validate assumptions with a focused test and consider edge cases.

## Practice

1. Read the example and predict its output before running it.
2. Change one input value or data type. Explain the result.
3. Describe one error case and how you would detect it.

## Guided Textbook Review

**Definition to remember:** A Python list is a mutable, ordered sequence storing references to objects. It supports indexing, slicing and in-place changes; its dynamic-array implementation makes indexing efficient and appending typically amortized constant time.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is a list? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Lists. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Lists](/images/courses/c02/concept-07.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- A list is a mutable ordered Python sequence that stores references to objects.
- A list is mutable and preserves element order.
