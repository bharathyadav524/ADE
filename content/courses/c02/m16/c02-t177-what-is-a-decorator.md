---
id: c02-t177
title: "What is a decorator?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [python, what-is-a-decorator, iterators-generators-decorators]
objectives:
  - Explain "What is a decorator?" in simple English.
  - Identify the role of this concept in a working Python program.
prerequisites: [c02-t176]
related: [c02-t178]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial course-wide draft, awaiting detailed editorial and visual review.
---

## Interview Question

**What is a decorator?**

## Technical Definition

**a decorator** is a Python-related concept used when processing log lines without loading them all. Its exact behavior depends on the language rules or runtime implementation; this lesson introduces the concept and the mechanism that makes it useful.

## Simple Explanation

This matters in Python applications when processing log lines without loading them all. It affects correctness, readability, performance or reliability depending on the operation. Think of the everyday scenario of processing log lines without loading them all. Focus on what the input looks like, which Python feature handles it, and how the result changes.

## Why It Matters

This matters in Python applications when processing log lines without loading them all. It affects correctness, readability, performance or reliability depending on the operation.

## How It Works Internally

1. **Identify the input:** In the scenario, processing log lines without loading them all.
2. **Follow the mechanism:** Lazy iteration can reduce memory use and separate data production from consumption. A useful mental model is: iterable → iterator or generator → yield values. For an implementation-specific answer, inspect the behavior of the Python runtime and the data types involved.
3. **Observe the output:** The program produces a value, change in state, or effect depending on the operation.
4. **Check the rule:** Lazy iteration can reduce memory use and separate data production from consumption.



## Visual Explanation

This diagram shows how **What is a decorator?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  F["original function"] --> DEC["@timer decorator<br/>wrapper(*args)"]
  DEC --> PRE["before: start clock"] --> CALL["call original"] --> POST["after: log duration"] --> RES["return result"]
```

## Real-World Example

A developer is processing log lines without loading them all. The program must follow Python's actual rules for this operation. This matters in Python applications when processing log lines without loading them all. It affects correctness, readability, performance or reliability depending on the operation. Lazy iteration can reduce memory use and separate data production from consumption. A useful mental model is: iterable → iterator or generator → yield values. For an implementation-specific answer, inspect the behavior of the Python runtime and the data types involved.

## Comparisons

**Important boundary:** Lazy iteration can reduce memory use and separate data production from consumption. Do not assume the behavior is identical across Python implementations, data types or workloads.

## Syntax and Practical Example

```python
def decorate(func):
    def wrapper():
        return "[" + func() + "]"
    return wrapper
@decorate
def message():
    return "hello"
print(message())
```

## Verified Output

```text
[hello]
```

## Common Mistakes

A frequent mistake is assuming that the surface syntax fully explains runtime behavior. Lazy iteration can reduce memory use and separate data production from consumption. Always check the actual type, value, input constraints and exception behavior rather than memorizing a label.

## Troubleshooting

If the example behaves unexpectedly, reproduce the input, inspect the type and value, read the exception traceback if one appears, and isolate the smallest expression that fails. For performance questions, measure first and compare alternatives on representative inputs.

## Interview Questions

### Q: What is a decorator?
> level: Basic | type: Definition | exp: Fresher

**a decorator** is a Python-related concept used when processing log lines without loading them all. Its exact behavior depends on the language rules or runtime implementation; this lesson introduces the concept and the mechanism that makes it useful.

### Q: Explain the internal mechanism behind what is a decorator.
> level: Intermediate | type: Internal working | exp: 1–2 years

Lazy iteration can reduce memory use and separate data production from consumption. A useful mental model is: iterable → iterator or generator → yield values. For an implementation-specific answer, inspect the behavior of the Python runtime and the data types involved.

### Q: When would you use this in a real Python application?
> level: Advanced | type: Scenario-based | exp: 3–4 years

When processing log lines without loading them all, the choice matters because lazy iteration can reduce memory use and separate data production from consumption. Validate assumptions with a focused test and consider edge cases.

## Practice

1. Read the example and predict its output before running it.
2. Change one input value or data type. Explain the result.
3. Describe one error case and how you would detect it.

## Guided Textbook Review

**Definition to remember:** **a decorator** is a Python-related concept used when processing log lines without loading them all. Its exact behavior depends on the language rules or runtime implementation; this lesson introduces the concept and the mechanism that makes it useful.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is a decorator? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Iterators, Generators & Decorators. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Iterators, Generators & Decorators](/images/courses/c02/concept-06.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- **a decorator** is a Python-related concept used when processing log lines without loading them all. Its exact behavior depends on the language rules or runtime implementation; this lesson introduces the concept and the mechanism that makes it useful.
- Lazy iteration can reduce memory use and separate data production from consumption.
