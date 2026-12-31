---
id: c02-t021
title: "What is int?"
status: published
sample: false
difficulty: Beginner
version: 1.0.0
updated: 2026-12-09
tags: [python, variables-data-types, what-is-int]
objectives:
  - Give a short, accurate interview definition.
  - Explain how it works internally, with a diagram.
  - Apply it correctly in code and avoid common mistakes.
prerequisites: [c02-t020]
related: [c02-t022]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Rewritten with a textbook definition, topic-specific visual, verified code output and interview Q&A.
---

## Interview Question

**What is int?**

## Technical Definition

`int` is Python's built-in **integer type**. It represents whole numbers of **arbitrary precision**, so it never overflows; its size is limited only by available memory. `int` objects are **immutable**.

## Detailed Explanation

Key behaviour of `int`:

- **Arbitrary precision:** CPython stores large integers as a variable-length array of digits, adding more digits as the value grows. `2 ** 100` is exact.
- **Literals:** decimal `255`, binary `0b11111111`, octal `0o377`, hexadecimal `0xff`, and underscores for readability: `1_000_000`.
- **Division:** `/` always returns a `float`. `//` is **floor** division, which rounds toward negative infinity, and `%` returns a remainder with the sign of the divisor, so that `a == (a // b) * b + a % b`.
- **Conversion:** `int("42")`, `int("ff", 16)`, `int(3.9)` (truncates toward zero to `3`).
- **Relation to bool:** `bool` is a subclass of `int`; `True == 1` and `False == 0`.

## Simple Explanation

An `int` is a whole number such as `0`, `-7` or `1000000`. Unlike many languages, Python integers can grow as large as you need. You will never get a wrong answer because a number was too big.

## Why It Matters

Integers are used for counts, IDs, indexes, loop counters and money in paise or cents. Knowing how `//` and `%` behave with negative numbers prevents off-by-one and sign bugs.

## How It Works Internally

1. Python parses an integer literal and creates an `int` object.
2. Small values fit in a single internal digit; larger values allocate more digits.
3. Arithmetic creates a **new** `int` object for the result, because `int` is immutable.
4. `//` computes the floor of the true quotient; `%` returns the matching remainder.

## Visual Explanation

Concept map for **What is int?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Python Programming: Beginner to Advanced<br/>module: Variables & Data Types"] --> T(["What is int?"])
  T --> D["What it is<br/>int is Python's built-in integer<br/>type."]
  T --> W["Why it matters<br/>Integers are used for counts, IDs,<br/>indexes, loop counters and money<br/>in paise or cents."]
  D --> E["Real example<br/>An e-commerce system stores prices<br/>in paise as integers (49999 for<br/>₹499.99) to avoid floating-point<br/>rounding."]
  D --> M["Watch out<br/>Expecting / to return an integer."]
```

## Real-World Example

An e-commerce system stores prices in paise as integers (`49999` for ₹499.99) to avoid floating-point rounding. Rupees are `amount // 100` and paise are `amount % 100`.

## Comparisons

| Feature | Python `int` | C / Java `int` |
|---|---|---|
| Size | Unlimited (memory-bound) | Fixed 32 bits |
| Overflow | Never | Wraps around or errors |
| `-7 // 2` | `-4` (floor) | `-3` in C/Java (truncation) |

## Syntax and Practical Example

```python
number = int("42")
print(number + 8)
```

## Verified Output

```text
50
```

## Common Mistakes

- Expecting `/` to return an integer. Use `//` for integer division.
- Expecting `-7 // 2` to be `-3`.
- Calling `int("3.5")`, which raises `ValueError`. Use `int(float("3.5"))` if truncation is intended.

## Troubleshooting

For `ValueError: invalid literal for int() with base 10`, the text contains characters other than digits (spaces inside, commas, decimals or currency symbols). Clean it first, for example `int(text.strip().replace(",", ""))`.

## Interview Questions

### Q: What is int in Python?
> level: Basic | type: Definition | exp: Fresher

The built-in immutable integer type with arbitrary precision; it never overflows.

### Q: What is the difference between `/`, `//` and `%`?
> level: Intermediate | type: Comparison | exp: 1–2 years

`/` is true division returning a float. `//` is floor division. `%` is the remainder consistent with floor division.

### Q: Why can Python integers be arbitrarily large, and what is the cost?
> level: Advanced | type: Internal working | exp: 3–4 years

CPython stores big integers as variable-length arrays of digits. The cost is extra memory and slower arithmetic for very large values compared with fixed-size machine integers.

## Practice

1. Compute `2 ** 64` and compare with the 64-bit unsigned limit.
2. Convert `"1010"` from binary using `int("1010", 2)`.
3. Explain the results of `-7 // 2` and `-7 % 2`.

## Guided Textbook Review

**Definition to remember:** `int` is Python's built-in **integer type**. It represents whole numbers of **arbitrary precision**, so it never overflows; its size is limited only by available memory. `int` objects are **immutable**.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is int? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Variables & Data Types. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Variables & Data Types](/images/courses/c02/concept-02.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- `int` is immutable and arbitrary precision.
- `//` floors toward negative infinity; `%` matches it.
- `bool` is a subclass of `int`.
