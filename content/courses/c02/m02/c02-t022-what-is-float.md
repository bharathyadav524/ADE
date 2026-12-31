---
id: c02-t022
title: "What is float?"
status: published
sample: false
difficulty: Intermediate
version: 1.0.0
updated: 2026-12-09
tags: [python, variables-data-types, what-is-float]
objectives:
  - Give a short, accurate interview definition.
  - Explain how it works internally, with a diagram.
  - Apply it correctly in code and avoid common mistakes.
prerequisites: [c02-t021]
related: [c02-t023]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Rewritten with a textbook definition, topic-specific visual, verified code output and interview Q&A.
---

## Interview Question

**What is float?**

## Technical Definition

`float` is Python's built-in type for **floating-point numbers**, that is, numbers with a fractional part. In CPython it is a **64-bit IEEE 754 double-precision** value, giving about **15–17 significant decimal digits**. Many decimal fractions such as `0.1` cannot be represented exactly, so small rounding errors are normal.

## Detailed Explanation

A 64-bit IEEE 754 double has three fields:

| Field | Bits | Purpose |
|---|---:|---|
| Sign | 1 | Positive or negative |
| Exponent | 11 | Scale (power of two) |
| Fraction (significand) | 52 | Significant digits |

The value is approximately `(-1)^sign × 1.fraction × 2^(exponent − 1023)`.

Because the base is **binary**, numbers like `0.5` and `0.25` are exact, but `0.1` and `0.2` are stored as the nearest binary approximation. That is why `0.1 + 0.2` prints `0.30000000000000004`.

Special values: `float("inf")`, `float("-inf")` and `float("nan")`. `NaN` is not equal to anything, including itself. `sys.float_info` shows the limits; the largest finite value is about `1.8 × 10^308`.

For exact decimal arithmetic (money), use `decimal.Decimal`; for ratios, use `fractions.Fraction`.

## Simple Explanation

A `float` is a number with a decimal point, such as `99.5` or `3.14`. The computer stores it in binary with limited space, so some decimals are stored as very close approximations. Usually you do not notice, but comparing floats with `==` can fail.

## Why It Matters

Floats are used in measurements, statistics, machine learning and scientific code. Not understanding rounding causes failed equality checks, money errors and wrong test results.

## How It Works Internally

1. Python parses `0.1` and stores the closest 64-bit binary value.
2. `0.1 + 0.2` adds the two approximations in hardware.
3. The result is rounded to the nearest representable double, which is slightly above 0.3.
4. `repr()` prints the shortest decimal that round-trips to that double: `0.30000000000000004`.

## Visual Explanation

Concept map for **What is float?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Python Programming: Beginner to Advanced<br/>module: Variables & Data Types"] --> T(["What is float?"])
  T --> D["What it is<br/>float is Python's built-in type<br/>for floating-point numbers, that<br/>is, numbers with a fractional<br/>part."]
  T --> W["Why it matters<br/>Floats are used in measurements,<br/>statistics, machine learning and<br/>scientific code."]
  D --> E["Real example<br/>An invoice adds 0.1 + 0.2 rupees<br/>of tax and checks total == 0.3,<br/>which is False."]
  D --> M["Watch out<br/>Comparing floats with ==."]
```

## Real-World Example

An invoice adds `0.1 + 0.2` rupees of tax and checks `total == 0.3`, which is `False`. Using `Decimal("0.1") + Decimal("0.2")` gives exactly `0.3`. Alternatively, store amounts in paise as integers.

## Comparisons

| Type | Exact for decimals? | Speed | Typical use |
|---|---|---|---|
| `float` | No | Fast (hardware) | Science, ML, measurements |
| `decimal.Decimal` | Yes, to a set precision | Slower | Money, accounting |
| `fractions.Fraction` | Yes, exact ratios | Slowest | Exact rational maths |

## Syntax and Practical Example

```python
from decimal import Decimal
print(0.1 + 0.2)
print(Decimal("0.1") + Decimal("0.2"))
```

## Verified Output

```text
0.30000000000000004
0.3
```

## Common Mistakes

- Comparing floats with `==`. Use `math.isclose()`.
- Using `float` for money.
- Creating `Decimal(0.1)` from a float, which copies the binary error. Use `Decimal("0.1")`.

## Troubleshooting

If a test like `assert total == 0.3` fails although the numbers look right, print `repr(total)`. Replace the check with `math.isclose(total, 0.3)` or `pytest.approx`, or switch the calculation to `Decimal` if exact decimals are required.

## Interview Questions

### Q: What is float in Python?
> level: Basic | type: Definition | exp: Fresher

The built-in floating-point type, implemented in CPython as a 64-bit IEEE 754 double with about 15–17 significant digits.

### Q: Why is `0.1 + 0.2 != 0.3`?
> level: Intermediate | type: Internal working | exp: 1–2 years

`0.1`, `0.2` and `0.3` have no exact binary representation. Their stored approximations add to a value slightly different from the stored `0.3`.

### Q: How would you handle currency in a Python payment service?
> level: Advanced | type: Scenario-based | exp: 3–4 years

Use `Decimal` with string inputs and explicit rounding (for example `ROUND_HALF_UP`), or store integer minor units such as paise. Never accumulate money in `float`.

## Practice

1. Print `sum([0.1] * 10)` and explain the result.
2. Repeat with `Decimal("0.1")`.
3. Use `math.isclose` with a custom `rel_tol`.

## Guided Textbook Review

**Definition to remember:** `float` is Python's built-in type for **floating-point numbers**, that is, numbers with a fractional part. In CPython it is a **64-bit IEEE 754 double-precision** value, giving about **15–17 significant decimal digits**. Many decimal fractions such as `0.1` cannot be represented exactly, so small rounding errors are normal.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is float? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Variables & Data Types. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Variables & Data Types](/images/courses/c02/concept-02.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- `float` is a 64-bit IEEE 754 double in CPython.
- Many decimals are approximations; avoid `==`.
- Use `Decimal` or integer minor units for money.
