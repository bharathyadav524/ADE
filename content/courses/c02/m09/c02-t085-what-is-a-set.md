---
id: c02-t085
title: "What is a set?"
status: published
sample: false
difficulty: Intermediate
version: 1.0.0
updated: 2026-12-09
tags: [python, what-is-a-set, sets]
objectives:
  - Explain "What is a set?" in simple English.
  - Identify the role of this concept in a working Python program.
prerequisites: [c02-t084]
related: [c02-t086]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Reviewed demonstration lesson with a tested code example.
---

## Interview Question

**What is a set?**

## Technical Definition

A set is a mutable, unordered collection of distinct hashable objects. It uses hashing for typically efficient membership tests, insertion and removal.

## Simple Explanation

Use sets to deduplicate values and test membership. Think of the everyday scenario of removing repeated customer IDs. Focus on what the input looks like, which Python feature handles it, and how the result changes.

## Why It Matters

Use sets to deduplicate values and test membership.

## How It Works Internally

1. **Identify the input:** In the scenario, removing repeated customer IDs.
2. **Follow the mechanism:** Membership checks are usually efficient, but iteration order must not be relied on.
3. **Observe the output:** The program produces a value, change in state, or effect depending on the operation.
4. **Check the rule:** Sets provide uniqueness and membership testing through hashing.

## Visual Explanation

This diagram shows how **What is a set?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  A["A = {1, 2, 3}"] --> U["A | B = {1,2,3,4}"]
  B["B = {3, 4}"] --> U
  A --> I["A & B = {3}"]
  B --> I
  A --> D["A - B = {1, 2}"]
```

## Real-World Example

A developer is removing repeated customer IDs. The program must follow Python's actual rules for this operation. Use sets to deduplicate values and test membership. Membership checks are usually efficient, but iteration order must not be relied on.

## Comparisons

**Important boundary:** Sets provide uniqueness and membership testing through hashing. Do not assume the behavior is identical across Python implementations, data types or workloads.

## Syntax and Practical Example

```python
print(sorted(set([2, 1, 2])))
```

## Verified Output

```text
[1, 2]
```

## Common Mistakes

A frequent mistake is assuming that the surface syntax fully explains runtime behavior. Sets provide uniqueness and membership testing through hashing. Always check the actual type, value, input constraints and exception behavior rather than memorizing a label.

## Troubleshooting

If the example behaves unexpectedly, reproduce the input, inspect the type and value, read the exception traceback if one appears, and isolate the smallest expression that fails. For performance questions, measure first and compare alternatives on representative inputs.

## Interview Questions

### Q: What is a set?
> level: Basic | type: Definition | exp: Fresher

A set is a mutable unordered collection of distinct hashable elements.

### Q: Explain the internal mechanism behind what is a set.
> level: Intermediate | type: Internal working | exp: 1–2 years

Membership checks are usually efficient, but iteration order must not be relied on.

### Q: When would you use this in a real Python application?
> level: Advanced | type: Scenario-based | exp: 3–4 years

When removing repeated customer IDs, the choice matters because sets provide uniqueness and membership testing through hashing. Validate assumptions with a focused test and consider edge cases.

## Practice

1. Read the example and predict its output before running it.
2. Change one input value or data type. Explain the result.
3. Describe one error case and how you would detect it.

## Guided Textbook Review

**Definition to remember:** A set is a mutable, unordered collection of distinct hashable objects. It uses hashing for typically efficient membership tests, insertion and removal.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is a set? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Sets. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Sets](/images/courses/c02/concept-09.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- A set is a mutable unordered collection of distinct hashable elements.
- Sets provide uniqueness and membership testing through hashing.
