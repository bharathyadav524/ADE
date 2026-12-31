---
id: c02-t041
title: "What is a string?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [python, what-is-a-string, strings]
objectives:
  - Explain "What is a string?" in simple English.
  - Identify the role of this concept in a working Python program.
prerequisites: [c02-t040]
related: [c02-t042]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial course-wide draft, awaiting detailed editorial and visual review.
---

## Interview Question

**What is a string?**

## Technical Definition

A Python string (str) is an immutable sequence of Unicode code points used to represent text. Indexing, slicing and string methods produce values without modifying the original string.

## Simple Explanation

This matters in Python applications when cleaning a customer name from a CSV file. It affects correctness, readability, performance or reliability depending on the operation. Think of the everyday scenario of cleaning a customer name from a CSV file. Focus on what the input looks like, which Python feature handles it, and how the result changes.

## Why It Matters

This matters in Python applications when cleaning a customer name from a CSV file. It affects correctness, readability, performance or reliability depending on the operation.

## How It Works Internally

1. **Identify the input:** In the scenario, cleaning a customer name from a CSV file.
2. **Follow the mechanism:** Strings are immutable Unicode sequences in Python. A useful mental model is: text → string operation → new string. For an implementation-specific answer, inspect the behavior of the Python runtime and the data types involved.
3. **Observe the output:** The program produces a value, change in state, or effect depending on the operation.
4. **Check the rule:** Strings are immutable Unicode sequences in Python.



## Visual Explanation

Concept map for **What is a string?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Python Programming: Beginner to Advanced<br/>module: Strings"] --> T(["What is a string?"])
  T --> D["What it is<br/>A Python string (str) is an<br/>immutable sequence of Unicode code<br/>points used to represent text."]
  T --> W["Why it matters<br/>This matters in Python<br/>applications when cleaning a<br/>customer name from a CSV file."]
  D --> E["Real example<br/>A developer is cleaning a customer<br/>name from a CSV file."]
  D --> M["Watch out<br/>A frequent mistake is assuming<br/>that the surface syntax fully<br/>explains runtime behavior."]
```

## Real-World Example

A developer is cleaning a customer name from a CSV file. The program must follow Python's actual rules for this operation. This matters in Python applications when cleaning a customer name from a CSV file. It affects correctness, readability, performance or reliability depending on the operation. Strings are immutable Unicode sequences in Python. A useful mental model is: text → string operation → new string. For an implementation-specific answer, inspect the behavior of the Python runtime and the data types involved.

## Comparisons

**Important boundary:** Strings are immutable Unicode sequences in Python. Do not assume the behavior is identical across Python implementations, data types or workloads.

## Syntax and Practical Example

```python
name = "  Asha  "
print(name.strip().upper())
```

## Verified Output

```text
ASHA
```

## Common Mistakes

A frequent mistake is assuming that the surface syntax fully explains runtime behavior. Strings are immutable Unicode sequences in Python. Always check the actual type, value, input constraints and exception behavior rather than memorizing a label.

## Troubleshooting

If the example behaves unexpectedly, reproduce the input, inspect the type and value, read the exception traceback if one appears, and isolate the smallest expression that fails. For performance questions, measure first and compare alternatives on representative inputs.

## Interview Questions

### Q: What is a string?
> level: Basic | type: Definition | exp: Fresher

**a string** is a Python-related concept used when cleaning a customer name from a CSV file. Its exact behavior depends on the language rules or runtime implementation; this lesson introduces the concept and the mechanism that makes it useful.

### Q: Explain the internal mechanism behind what is a string.
> level: Intermediate | type: Internal working | exp: 1–2 years

Strings are immutable Unicode sequences in Python. A useful mental model is: text → string operation → new string. For an implementation-specific answer, inspect the behavior of the Python runtime and the data types involved.

### Q: When would you use this in a real Python application?
> level: Advanced | type: Scenario-based | exp: 3–4 years

When cleaning a customer name from a CSV file, the choice matters because strings are immutable unicode sequences in python. Validate assumptions with a focused test and consider edge cases.

## Practice

1. Read the example and predict its output before running it.
2. Change one input value or data type. Explain the result.
3. Describe one error case and how you would detect it.

## Guided Textbook Review

**Definition to remember:** A Python string (str) is an immutable sequence of Unicode code points used to represent text. Indexing, slicing and string methods produce values without modifying the original string.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is a string? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Strings. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Strings](/images/courses/c02/concept-04.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- **a string** is a Python-related concept used when cleaning a customer name from a CSV file. Its exact behavior depends on the language rules or runtime implementation; this lesson introduces the concept and the mechanism that makes it useful.
- Strings are immutable Unicode sequences in Python.
