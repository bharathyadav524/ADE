---
id: c02-t172
title: "What is a generator?"
status: published
sample: false
difficulty: Advanced
version: 1.0.0
updated: 2026-12-09
tags: [python, what-is-a-generator, iterators-generators-decorators]
objectives:
  - Explain "What is a generator?" in simple English.
  - Identify the role of this concept in a working Python program.
prerequisites: [c02-t171]
related: [c02-t173]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Reviewed demonstration lesson with a tested code example.
---

## Interview Question

**What is a generator?**

## Technical Definition

A generator is an iterator whose execution can pause and resume at yield expressions.

## Simple Explanation

Use generators to process large streams without materializing every value at once. Think of the everyday scenario of processing log lines without loading them all. Focus on what the input looks like, which Python feature handles it, and how the result changes.

## Why It Matters

Use generators to process large streams without materializing every value at once.

## How It Works Internally

1. **Identify the input:** In the scenario, processing log lines without loading them all.
2. **Follow the mechanism:** Each next() resumes the generator until it yields or finishes.
3. **Observe the output:** The program produces a value, change in state, or effect depending on the operation.
4. **Check the rule:** Lazy iteration can reduce memory use and separate data production from consumption.

## Visual Explanation

This diagram shows how **What is a generator?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TD
  IT["iterable: [10, 20, 30]"] --> GI["iter() creates iterator"]
  GI --> NX{"next() has value?"}
  NX -->|"yes"| BODY["run loop body with item"]
  BODY --> NX
  NX -->|"StopIteration"| END["loop ends"]
```

## Real-World Example

A developer is processing log lines without loading them all. The program must follow Python's actual rules for this operation. Use generators to process large streams without materializing every value at once. Each next() resumes the generator until it yields or finishes.

## Comparisons

**Important boundary:** Lazy iteration can reduce memory use and separate data production from consumption. Do not assume the behavior is identical across Python implementations, data types or workloads.

## Syntax and Practical Example

```python
def values():
    yield 1
    yield 2
print(list(values()))
```

## Verified Output

```text
[1, 2]
```

## Common Mistakes

A frequent mistake is assuming that the surface syntax fully explains runtime behavior. Lazy iteration can reduce memory use and separate data production from consumption. Always check the actual type, value, input constraints and exception behavior rather than memorizing a label.

## Troubleshooting

If the example behaves unexpectedly, reproduce the input, inspect the type and value, read the exception traceback if one appears, and isolate the smallest expression that fails. For performance questions, measure first and compare alternatives on representative inputs.

## Interview Questions

### Q: What is a generator?
> level: Basic | type: Definition | exp: Fresher

A generator is an iterator whose execution can pause and resume at yield expressions.

### Q: Explain the internal mechanism behind what is a generator.
> level: Intermediate | type: Internal working | exp: 1–2 years

Each next() resumes the generator until it yields or finishes.

### Q: When would you use this in a real Python application?
> level: Advanced | type: Scenario-based | exp: 3–4 years

When processing log lines without loading them all, the choice matters because lazy iteration can reduce memory use and separate data production from consumption. Validate assumptions with a focused test and consider edge cases.

## Practice

1. Read the example and predict its output before running it.
2. Change one input value or data type. Explain the result.
3. Describe one error case and how you would detect it.

## Guided Textbook Review

**Definition to remember:** A generator is an iterator whose execution can pause and resume at yield expressions.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is a generator? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Iterators, Generators & Decorators. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Iterators, Generators & Decorators](/images/courses/c02/concept-06.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- A generator is an iterator whose execution can pause and resume at yield expressions.
- Lazy iteration can reduce memory use and separate data production from consumption.
