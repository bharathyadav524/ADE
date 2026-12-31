---
id: c01-t041
title: "What is an Operator?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [programming, operators, python]
objectives:
  - "Define operators and operands."
  - "Use each operator category correctly."
  - "Understand precedence and common traps."
prerequisites: [c01-t040]
related: [c01-t042]
glossary:
  - term: "Operator"
    definition: "A symbol or keyword that performs an operation on one or more values (operands)."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is an Operator?**

## Technical Definition

An **operator** is a symbol or keyword that performs an operation on one or more values called **operands** and produces a result. Python categories: **arithmetic** (`+ - * / // % **`), **comparison** (`== != < > <= >=`), **logical** (`and or not`), **assignment** (`= += -=`), **membership** (`in`, `not in`), **identity** (`is`) and **bitwise** (`& | ^ ~ << >>`).

## Simple Explanation

In `price * qty`, `*` is the operator and `price` and `qty` are operands. Operators are the verbs of a programming language: add, compare, check, combine.

## Why It Matters

Filters and calculations in Python, SQL and PySpark are built from operators: `amount > 1000 and city == "Hyderabad"`. A wrong operator (`/` vs `//`, `=` vs `==`, `and` vs `&` in pandas) is a frequent cause of wrong results.

## How It Works Internally

1. Python parses the expression and builds a tree based on **precedence** (`*` before `+`, comparisons before `and`).
2. Operands are evaluated left to right.
3. Each operator calls a special method on the object, e.g. `a + b` → `a.__add__(b)`; this is why `+` adds numbers but joins strings.
4. `and` / `or` **short-circuit**: if the left side decides the answer, the right side is not evaluated.

## Visual Explanation

![Operator families](images/courses/c01/operator-types.svg "Operator families")

## Practical Implementation

Try it yourself:

```python
price, qty = 499, 3
print("Arithmetic:", price * qty, 7 / 2, 7 // 2, 7 % 2, 2 ** 10)
print("Comparison:", price > 400, price == 499)
print("Logical:", price > 400 and qty < 2)
print("Membership:", "Pune" in ["Hyderabad", "Pune"])
print("Precedence:", 2 + 3 * 4, (2 + 3) * 4)
qty += 1
print("Augmented assignment:", qty)
print("Short-circuit avoids error:", qty == 0 or 10 / qty > 1)
```

## Expected Output

```output
Arithmetic: 1497 3.5 3 1 1024
Comparison: True True
Logical: False
Membership: True
Precedence: 14 20
Augmented assignment: 4
Short-circuit avoids error: True
```

## Comparisons

| Python | SQL | Meaning |
|---|---|---|
| `==` | `=` | Equal |
| `!=` | `<>` or `!=` | Not equal |
| `and`, `or`, `not` | `AND`, `OR`, `NOT` | Logical |
| `x is None` | `x IS NULL` | Missing value check |
| `in` | `IN (...)` | Membership |

## Common Mistakes

- `=` (assign) vs `==` (compare).
- `/` always returns float in Python 3; use `//` for integer division.
- In pandas use `&`, `|` with brackets: `df[(df.a > 1) & (df.b < 5)]`, not `and`.
- In SQL, `col = NULL` is never true; use `IS NULL`.

## Interview Questions

### Q: What is an operator?
> level: Basic | type: Definition | exp: Fresher

A symbol or keyword that performs an operation on operands and returns a result, like `+`, `==`, `and`, `in`.

### Q: What is the difference between `==` and `is` in Python?
> level: Intermediate | type: Comparison | exp: 1–2 years

`==` compares values (equality); `is` checks whether two names refer to the same object (identity). Use `is` only for singletons such as `None`: `if x is None`.

### Q: What is short-circuit evaluation and why is it useful?
> level: Intermediate | type: Internal working | exp: 1–2 years

With `and`/`or`, Python stops evaluating as soon as the result is known. `x != 0 and 10/x > 1` never divides by zero because the right side is skipped when `x` is 0. It also avoids unnecessary expensive calls.

## Practice

1. Calculate GST of 18% on 1,250 and round to 2 decimals.
2. Predict then check: `10 - 2 ** 2 * 3`.

## Summary

- Operators act on **operands** to produce a result.
- Know **precedence**; use brackets for clarity.
- `==` vs `is`, `/` vs `//`, `and` vs `&` (pandas).
