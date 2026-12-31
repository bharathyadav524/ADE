---
id: c02-t080
title: "What is a tuple?"
status: published
sample: false
difficulty: Intermediate
version: 1.0.0
updated: 2026-12-09
tags: [python, what-is-a-tuple, tuples]
objectives:
  - Explain "What is a tuple?" in simple English.
  - Identify the role of this concept in a working Python program.
prerequisites: [c02-t079]
related: [c02-t081]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Reviewed demonstration lesson with a tested code example.
---

## Interview Question

**What is a tuple?**

## Technical Definition

A tuple is an immutable, ordered Python sequence. Its element references cannot be replaced, although mutable objects inside a tuple can still change.

## Simple Explanation

Use tuples for fixed groups of values such as coordinates or return values. Think of the everyday scenario of storing an immutable coordinate pair. Focus on what the input looks like, which Python feature handles it, and how the result changes.

## Why It Matters

Use tuples for fixed groups of values such as coordinates or return values.

## How It Works Internally

1. **Identify the input:** In the scenario, storing an immutable coordinate pair.
2. **Follow the mechanism:** Tuple immutability prevents changing element references, but mutable objects inside a tuple can still change.
3. **Observe the output:** The program produces a value, change in state, or effect depending on the operation.
4. **Check the rule:** Tuples are immutable containers, although referenced objects may be mutable.

## Visual Explanation

This diagram shows how **What is a tuple?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  T["point = (3, 4)<br/>ordered, immutable"] --> H["hashable -> can be dict key"]
  T --> U["unpacking: x, y = point"]
  T --> X["point[0] = 9 -> TypeError"]
```

## Real-World Example

A developer is storing an immutable coordinate pair. The program must follow Python's actual rules for this operation. Use tuples for fixed groups of values such as coordinates or return values. Tuple immutability prevents changing element references, but mutable objects inside a tuple can still change.

## Comparisons

**Important boundary:** Tuples are immutable containers, although referenced objects may be mutable. Do not assume the behavior is identical across Python implementations, data types or workloads.

## Syntax and Practical Example

```python
point = (3, 4)
print(point[0], point[1])
```

## Verified Output

```text
3 4
```

## Common Mistakes

A frequent mistake is assuming that the surface syntax fully explains runtime behavior. Tuples are immutable containers, although referenced objects may be mutable. Always check the actual type, value, input constraints and exception behavior rather than memorizing a label.

## Troubleshooting

If the example behaves unexpectedly, reproduce the input, inspect the type and value, read the exception traceback if one appears, and isolate the smallest expression that fails. For performance questions, measure first and compare alternatives on representative inputs.

## Interview Questions

### Q: What is a tuple?
> level: Basic | type: Definition | exp: Fresher

A tuple is an immutable ordered Python sequence.

### Q: Explain the internal mechanism behind what is a tuple.
> level: Intermediate | type: Internal working | exp: 1–2 years

Tuple immutability prevents changing element references, but mutable objects inside a tuple can still change.

### Q: When would you use this in a real Python application?
> level: Advanced | type: Scenario-based | exp: 3–4 years

When storing an immutable coordinate pair, the choice matters because tuples are immutable containers, although referenced objects may be mutable. Validate assumptions with a focused test and consider edge cases.

## Practice

1. Read the example and predict its output before running it.
2. Change one input value or data type. Explain the result.
3. Describe one error case and how you would detect it.

## Guided Textbook Review

**Definition to remember:** A tuple is an immutable, ordered Python sequence. Its element references cannot be replaced, although mutable objects inside a tuple can still change.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is a tuple? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Tuples. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Tuples](/images/courses/c02/concept-08.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- A tuple is an immutable ordered Python sequence.
- Tuples are immutable containers, although referenced objects may be mutable.
