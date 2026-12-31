---
id: c02-t023
title: "What is complex?"
status: published
sample: false
difficulty: Intermediate
version: 1.0.0
updated: 2026-12-09
tags: [python, variables-data-types, what-is-complex]
objectives:
  - Give a short, accurate interview definition.
  - Explain how it works internally, with a diagram.
  - Apply it correctly in code and avoid common mistakes.
prerequisites: [c02-t022]
related: [c02-t024]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Rewritten with a textbook definition, topic-specific visual, verified code output and interview Q&A.
---

## Interview Question

**What is complex?**

## Technical Definition

`complex` is Python's built-in type for **complex numbers** of the form `a + bj`, where `a` is the real part, `b` is the imaginary part and `j` is the square root of −1. Both parts are stored as `float`. Complex numbers are immutable.

## Detailed Explanation

- **Creation:** literal `3 + 4j`, or `complex(3, 4)`, or `complex("3+4j")`.
- **Parts:** `z.real` and `z.imag` return floats; `z.conjugate()` flips the sign of the imaginary part.
- **Magnitude:** `abs(z)` returns `sqrt(real² + imag²)`.
- **Arithmetic:** `+ - * / **` follow complex algebra, where `j * j == -1`.
- **Ordering:** `<` and `>` are **not** defined for complex numbers; comparing them raises `TypeError`.
- **Maths functions:** use the `cmath` module (for example `cmath.sqrt(-1)`); `math.sqrt(-1)` raises `ValueError`.

## Simple Explanation

A complex number is a point on a 2-D plane: the real part moves left/right and the imaginary part moves up/down. `3 + 4j` means 3 steps right and 4 steps up, which is 5 steps away from the origin.

## Why It Matters

Complex numbers are used in signal processing, electrical engineering (AC circuits), Fourier transforms in data science, and some physics and ML maths. Python supports them without extra libraries.

## How It Works Internally

1. `z = 3 + 4j` creates a complex object holding two floats: 3.0 and 4.0.
2. `abs(z)` computes `sqrt(3² + 4²) = 5.0`.
3. `z * (1 - 2j)` expands to `3 − 6j + 4j − 8j²`; since `j² = −1`, the result is `11 − 2j`.
4. `z.conjugate()` returns `3 − 4j`.

## Visual Explanation

Concept map for **What is complex?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Python Programming: Beginner to Advanced<br/>module: Variables & Data Types"] --> T(["What is complex?"])
  T --> D["What it is<br/>complex is Python's built-in type<br/>for complex numbers of the form a<br/>+ bj, where a is the real part, b<br/>is the imaginary ..."]
  T --> W["Why it matters<br/>Complex numbers are used in signal<br/>processing, electrical engineering<br/>(AC circuits), Fourier ..."]
  D --> E["Real example<br/>In signal processing, NumPy's FFT<br/>returns complex numbers."]
  D --> M["Watch out<br/>Writing i instead of j for the<br/>imaginary unit."]
```

## Real-World Example

In signal processing, NumPy's FFT returns complex numbers. `abs()` of each value gives the strength of a frequency, and the angle (`cmath.phase`) gives its phase.

## Comparisons

| | `int` / `float` | `complex` |
|---|---|---|
| Parts | One value | Real + imaginary (two floats) |
| Ordering (`<`) | Supported | `TypeError` |
| Square root of −1 | `math.sqrt` raises `ValueError` | `cmath.sqrt(-1)` → `1j` |

## Practical Implementation

```python
import cmath
z = 3 + 4j
print(z.real, z.imag)
print(abs(z))
print(z * (1 - 2j))
print(z.conjugate())
print(cmath.sqrt(-1))
```

## Expected Output

```text
3.0 4.0
5.0
(11-2j)
(3-4j)
1j
```

This output was produced by running the code above with Python 3.

## Common Mistakes

- Writing `i` instead of `j` for the imaginary unit.
- Writing `4 j` with a space, or `j` alone; the literal must be like `1j`.
- Comparing complex numbers with `<`.

## Troubleshooting

`ValueError: math domain error` from `math.sqrt(-4)` means you need complex results: use `cmath.sqrt(-4)`, which returns `2j`.

## Interview Questions

### Q: What is complex in Python?
> level: Basic | type: Definition | exp: Fresher

A built-in immutable type for numbers `a + bj`, storing real and imaginary parts as floats.

### Q: How do you get the magnitude of a complex number?
> level: Intermediate | type: Coding | exp: 1–2 years

Use `abs(z)`, which returns `sqrt(z.real**2 + z.imag**2)`.

### Q: Why can't complex numbers be compared with `<`?
> level: Advanced | type: Conceptual | exp: 3–4 years

Complex numbers have no natural total ordering compatible with arithmetic, so Python does not define `<` for them and raises `TypeError`. Compare magnitudes with `abs()` if needed.

## Practice

1. Create `complex(1, -1)` and print its parts and magnitude.
2. Verify that `1j ** 2 == -1`.
3. Use `cmath.phase(1j)` and explain the result in radians.

## Guided Textbook Review

**Definition to remember:** `complex` is Python's built-in type for **complex numbers** of the form `a + bj`, where `a` is the real part, `b` is the imaginary part and `j` is the square root of −1. Both parts are stored as `float`. Complex numbers are immutable.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is complex? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Variables & Data Types. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Variables & Data Types](/images/courses/c02/concept-02.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- `complex` stores real and imaginary parts as floats.
- `j` is the imaginary unit; `abs()` gives magnitude.
- Use `cmath` for complex maths; ordering is not defined.
