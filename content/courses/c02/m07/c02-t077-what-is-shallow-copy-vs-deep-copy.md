---
id: c02-t077
title: "What is shallow copy vs deep copy?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [python, what-is-shallow-copy-vs-deep-copy, lists]
objectives:
  - Explain "What is shallow copy vs deep copy?" in simple English.
  - Identify the role of this concept in a working Python program.
prerequisites: [c02-t076]
related: [c02-t078]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial course-wide draft, awaiting detailed editorial and visual review.
---

## Interview Question

**What is shallow copy vs deep copy?**

## Technical Definition

**shallow copy vs deep copy** is a Python-related concept used when storing order amounts in an ordered sequence. Its exact behavior depends on the language rules or runtime implementation; this lesson introduces the concept and the mechanism that makes it useful.

## Simple Explanation

This matters in Python applications when storing order amounts in an ordered sequence. It affects correctness, readability, performance or reliability depending on the operation. Think of the everyday scenario of storing order amounts in an ordered sequence. Focus on what the input looks like, which Python feature handles it, and how the result changes.

## Why It Matters

This matters in Python applications when storing order amounts in an ordered sequence. It affects correctness, readability, performance or reliability depending on the operation.

## How It Works Internally

1. **Identify the input:** In the scenario, storing order amounts in an ordered sequence.
2. **Follow the mechanism:** A list is mutable and preserves element order. A useful mental model is: list name → object → indexed elements. For an implementation-specific answer, inspect the behavior of the Python runtime and the data types involved.
3. **Observe the output:** The program produces a value, change in state, or effect depending on the operation.
4. **Check the rule:** A list is mutable and preserves element order.



## Visual Explanation

Concept map for **What is shallow copy vs deep copy?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Python Programming: Beginner to Advanced<br/>module: Lists"] --> T(["What is shallow copy vs deep<br/>copy?"])
  T --> A["shallow copy"]
  T --> B["deep copy"]
  T --> D["What it is<br/>shallow copy vs deep copy is a<br/>Python-related concept used when<br/>storing order amounts in an<br/>ordered sequence."]
  T --> W["Why it matters<br/>This matters in Python<br/>applications when storing order<br/>amounts in an ordered sequence."]
  D --> E["Real example<br/>A developer is storing order<br/>amounts in an ordered sequence."]
  D --> M["Watch out<br/>A frequent mistake is assuming<br/>that the surface syntax fully<br/>explains runtime behavior."]
```

## Real-World Example

A developer is storing order amounts in an ordered sequence. The program must follow Python's actual rules for this operation. This matters in Python applications when storing order amounts in an ordered sequence. It affects correctness, readability, performance or reliability depending on the operation. A list is mutable and preserves element order. A useful mental model is: list name → object → indexed elements. For an implementation-specific answer, inspect the behavior of the Python runtime and the data types involved.

## Comparisons

**Important boundary:** A list is mutable and preserves element order. Do not assume the behavior is identical across Python implementations, data types or workloads.

## Practical Implementation

**Related module example (illustration, not a complete implementation of this individual topic):**

```python
amounts = [100, 200]
amounts.append(300)
print(amounts[0], len(amounts))
```

## Expected Output

```text
100 3
```

This is a verified module-level example. A topic-specific implementation and explanation are still needed before this lesson is published.


## Common Mistakes

A frequent mistake is assuming that the surface syntax fully explains runtime behavior. A list is mutable and preserves element order. Always check the actual type, value, input constraints and exception behavior rather than memorizing a label.

## Troubleshooting

If the example behaves unexpectedly, reproduce the input, inspect the type and value, read the exception traceback if one appears, and isolate the smallest expression that fails. For performance questions, measure first and compare alternatives on representative inputs.

## Interview Questions

### Q: What is shallow copy vs deep copy?
> level: Basic | type: Definition | exp: Fresher

**shallow copy vs deep copy** is a Python-related concept used when storing order amounts in an ordered sequence. Its exact behavior depends on the language rules or runtime implementation; this lesson introduces the concept and the mechanism that makes it useful.

### Q: Explain the internal mechanism behind what is shallow copy vs deep copy.
> level: Intermediate | type: Internal working | exp: 1–2 years

A list is mutable and preserves element order. A useful mental model is: list name → object → indexed elements. For an implementation-specific answer, inspect the behavior of the Python runtime and the data types involved.

### Q: When would you use this in a real Python application?
> level: Advanced | type: Scenario-based | exp: 3–4 years

When storing order amounts in an ordered sequence, the choice matters because a list is mutable and preserves element order. Validate assumptions with a focused test and consider edge cases.

## Practice

1. Read the example and predict its output before running it.
2. Change one input value or data type. Explain the result.
3. Describe one error case and how you would detect it.

## Guided Textbook Review

**Definition to remember:** **shallow copy vs deep copy** is a Python-related concept used when storing order amounts in an ordered sequence. Its exact behavior depends on the language rules or runtime implementation; this lesson introduces the concept and the mechanism that makes it useful.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is shallow copy vs deep copy? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Lists. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Lists](/images/courses/c02/concept-07.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- **shallow copy vs deep copy** is a Python-related concept used when storing order amounts in an ordered sequence. Its exact behavior depends on the language rules or runtime implementation; this lesson introduces the concept and the mechanism that makes it useful.
- A list is mutable and preserves element order.
