---
id: c02-t028
title: "What is implicit vs explicit conversion?"
status: published
sample: false
difficulty: Intermediate
version: 1.0.0
updated: 2026-12-09
tags: [python, variables-data-types, what-is-implicit-vs-explicit-conversion]
objectives:
  - Give a short, accurate interview definition.
  - Explain how it works internally, with a diagram.
  - Apply it correctly in code and avoid common mistakes.
prerequisites: [c02-t027]
related: [c02-t029]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Rewritten with a textbook definition, topic-specific visual, verified code output and interview Q&A.
---

## Interview Question

**What is implicit vs explicit conversion?**

## Technical Definition

**Implicit conversion** (coercion) is a type change that Python performs **automatically**, which it does only between related numeric types: `bool → int → float → complex`. **Explicit conversion** is a change you request yourself by calling a constructor such as `int()` or `str()`. Python never implicitly converts between text and numbers.

## Detailed Explanation

**Implicit (automatic) numeric promotion.** In mixed arithmetic, the result uses the "wider" type so no information is lost unnecessarily:

| Expression | Result type |
|---|---|
| `True + 5` | `int` → `6` |
| `3 + 2.5` | `float` → `5.5` |
| `2 + 1j` | `complex` → `(2+1j)` |
| `7 / 2` | `float` → `3.5` (true division always returns float) |

Internally, `int.__add__` returns `NotImplemented` for a float operand, so Python tries `float.__radd__`, which converts the integer and performs float addition.

**Explicit conversion** is required everywhere else, for example `int("25") + 1` or `"Total: " + str(10)`. This is part of Python's **strong typing**: it raises `TypeError` instead of guessing.

## Simple Explanation

Python helps you only with numbers: add a whole number to a decimal and it quietly uses decimal maths. For anything else, such as adding text to a number, you must convert it yourself.

## Why It Matters

Knowing which conversions happen automatically explains unexpected `float` results and `TypeError` messages, and it helps when reading data from forms and files.

## How It Works Internally

1. Python evaluates `3 + 2.5`; `int.__add__(3, 2.5)` returns `NotImplemented`.
2. Python calls `float.__radd__(2.5, 3)`, which treats 3 as `3.0`.
3. The result is the float `5.5`.
4. For `"25" + 1`, neither `str` nor `int` support it, so you must write `int("25") + 1` explicitly.

## Visual Explanation

Concept map for **What is implicit vs explicit conversion?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Python Programming: Beginner to Advanced<br/>module: Variables & Data Types"] --> T(["What is implicit vs explicit<br/>conversion?"])
  T --> A["implicit"]
  T --> B["explicit conversion"]
  T --> D["What it is<br/>Implicit conversion (coercion) is<br/>a type change that Python performs<br/>automatically, which it does only<br/>between related ..."]
  T --> W["Why it matters<br/>Knowing which conversions happen<br/>automatically explains unexpected<br/>float results and TypeError ..."]
  D --> E["Real example<br/>A form sends age = '25'."]
  D --> M["Watch out<br/>Expecting '5' + 5 to give 10 or<br/>'55'."]
```

## Real-World Example

A form sends `age = "25"`. `age + 1` raises `TypeError`, so the code uses `int(age) + 1`. When that integer is later multiplied by a rate `0.5`, Python implicitly promotes the result to `float`.

## Comparisons

| | Implicit conversion | Explicit conversion |
|---|---|---|
| Who triggers it | Python, automatically | Programmer, with a constructor call |
| Allowed types | Numeric: bool, int, float, complex | Any supported conversion |
| Risk | Unexpected `float` results | `ValueError` on bad input |
| Example | `3 + 2.5 → 5.5` | `int("25") → 25` |

## Practical Implementation

```python
print(3 + 2.5, type(3 + 2.5).__name__)
print(2 + 1j)
print(True + 5)
print(7 / 2)
age = "25"
print(int(age) + 1)
```

## Expected Output

```text
5.5 float
(2+1j)
6
3.5
26
```

This output was produced by running the code above with Python 3.

## Common Mistakes

- Expecting `"5" + 5` to give `10` or `"55"`.
- Being surprised that `6 / 2` is `3.0` (a float).
- Assuming very large integers convert to float exactly; precision can be lost beyond 2**53.

## Troubleshooting

If an ID or count unexpectedly appears as `3.0`, a division or a float in the calculation promoted it. Use `//` for integer division or convert back explicitly with `int()` after checking the value is whole.

## Interview Questions

### Q: What is implicit conversion in Python?
> level: Basic | type: Definition | exp: Fresher

Automatic promotion between numeric types in mixed operations: bool to int to float to complex.

### Q: Does Python implicitly convert strings to numbers?
> level: Intermediate | type: Conceptual | exp: 1–2 years

No. Python is strongly typed; `"5" + 5` raises `TypeError`. You must use `int()`, `float()` or `str()` explicitly.

### Q: How does Python decide the result type of `3 + 2.5`?
> level: Advanced | type: Internal working | exp: 3–4 years

`int.__add__` returns `NotImplemented` for a float, so Python calls `float.__radd__`, which converts the int and returns a float.

## Practice

1. Predict the types of `1 + True`, `1 + 1.0`, `1.0 + 1j`.
2. Fix `"Total: " + 10`.
3. Show precision loss with `float(2**53 + 1)`.

## Guided Textbook Review

**Definition to remember:** **Implicit conversion** (coercion) is a type change that Python performs **automatically**, which it does only between related numeric types: `bool → int → float → complex`. **Explicit conversion** is a change you request yourself by calling a constructor such as `int()` or `str()`. Python never implicitly converts between text and numbers.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is implicit vs explicit conversion? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Variables & Data Types. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Variables & Data Types](/images/courses/c02/concept-02.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- Implicit conversion only promotes numeric types.
- Text ↔ number conversion is always explicit.
- `/` always returns a float.
