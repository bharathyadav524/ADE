---
id: c02-t027
title: "What is type conversion?"
status: published
sample: false
difficulty: Intermediate
version: 1.0.0
updated: 2026-12-09
tags: [python, variables-data-types, what-is-type-conversion]
objectives:
  - Give a short, accurate interview definition.
  - Explain how it works internally, with a diagram.
  - Apply it correctly in code and avoid common mistakes.
prerequisites: [c02-t026]
related: [c02-t028]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Rewritten with a textbook definition, topic-specific visual, verified code output and interview Q&A.
---

## Interview Question

**What is type conversion?**

## Technical Definition

**Type conversion** (type casting) is creating a value of one type from a value of another type, for example text to integer. In Python it is done by calling the target type's constructor, such as `int()`, `float()`, `str()`, `list()` or `bool()`. Conversion **creates a new object**; the original is not changed, and invalid input raises `ValueError` or `TypeError`.

## Detailed Explanation

Common conversions:

| Call | Example | Result | Notes |
|---|---|---|---|
| `int(x)` | `int("42")`, `int(9.99)` | `42`, `9` | Float is truncated toward zero |
| `float(x)` | `float("3.5")` | `3.5` | Accepts `"inf"`, `"nan"` |
| `str(x)` | `str(10)` | `"10"` | Works for any object |
| `bool(x)` | `bool("")` | `False` | Uses truthiness rules |
| `list(x)` | `list("abc")` | `['a','b','c']` | Any iterable |
| `tuple(x)`, `set(x)`, `dict(pairs)` | `set([1,1,2])` | `{1, 2}` | Any suitable iterable |

Each constructor calls the source object's conversion hooks, for example `__int__`, `__float__`, `__str__` or `__index__`.

`int()` truncates; `round()` rounds to the nearest value, using **banker's rounding** for exact halves (`round(2.5) == 2`).

## Simple Explanation

Data often arrives in the wrong form, such as the age `"25"` typed as text. Type conversion turns it into the form you need, such as the number `25`, so you can calculate with it.

## Why It Matters

All external data (user input, CSV files, environment variables, query strings) arrives as text. Converting and validating it correctly is a core skill in automation and data engineering.

## How It Works Internally

1. `int("42")` reads the characters and builds a new `int` object 42.
2. The original string `"42"` still exists unchanged.
3. `int("12a")` finds an invalid character and raises `ValueError`.
4. `list("abc")` iterates the string and collects each character into a new list.

## Visual Explanation

Concept map for **What is type conversion?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Python Programming: Beginner to Advanced<br/>module: Variables & Data Types"] --> T(["What is type conversion?"])
  T --> D["What it is<br/>Type conversion (type casting) is<br/>creating a value of one type from<br/>a value of another type, for<br/>example text to ..."]
  T --> W["Why it matters<br/>All external data (user input, CSV<br/>files, environment variables,<br/>query strings) arrives as text."]
  D --> E["Real example<br/>Reading orders.csv gives every<br/>field as a string."]
  D --> M["Watch out<br/>Expecting int('3.5') to work."]
```

## Real-World Example

Reading `orders.csv` gives every field as a string. Before summing, the pipeline converts `quantity = int(row["quantity"])` and `price = float(row["price"])` inside a `try` block, and sends rows that raise `ValueError` to a rejected-records file.

## Comparisons

| | `int(9.99)` | `round(9.99)` | `math.floor(-9.5)` | `round(2.5)` |
|---|---|---|---|---|
| Result | `9` | `10` | `-10` | `2` |
| Rule | Truncate toward 0 | Nearest | Toward −∞ | Half to even |

## Practical Implementation

```python
print(int("42") + 1)
print(float("3.5"), str(10) + "%")
print(int(9.99), round(9.99), round(2.5))
print(list("abc"), tuple([1, 2]))
try:
    int("12a")
except ValueError as error:
    print("ValueError:", error)
```

## Expected Output

```text
43
3.5 10%
9 10 2
['a', 'b', 'c'] (1, 2)
ValueError: invalid literal for int() with base 10: '12a'
```

This output was produced by running the code above with Python 3.

## Common Mistakes

- Expecting `int("3.5")` to work.
- Expecting `int(9.99)` to round up.
- Expecting `bool("False")` to be `False`.

## Troubleshooting

For `ValueError: could not convert string to float: '1,234.50'`, remove thousands separators first: `float(text.replace(",", ""))`. For unknown or messy data, wrap the conversion in `try/except ValueError` and log the bad value.

## Interview Questions

### Q: What is type conversion in Python?
> level: Basic | type: Definition | exp: Fresher

Creating a value of another type by calling the target type's constructor, such as `int()` or `str()`. It returns a new object.

### Q: What is the difference between `int(x)` and `round(x)`?
> level: Intermediate | type: Comparison | exp: 1–2 years

`int()` truncates toward zero; `round()` rounds to the nearest integer and uses banker's rounding for exact halves.

### Q: How would you safely convert a CSV column to integers?
> level: Advanced | type: Scenario-based | exp: 3–4 years

Strip whitespace, handle empty strings as `None`, convert inside `try/except ValueError`, collect rejected rows with their reasons, and report counts of converted versus rejected rows.

## Practice

1. Convert `"  7 "` to an integer.
2. Write `safe_int(text, default=None)`.
3. Explain why `round(3.5)` is `4` but `round(2.5)` is `2`.

## Guided Textbook Review

**Definition to remember:** **Type conversion** (type casting) is creating a value of one type from a value of another type, for example text to integer. In Python it is done by calling the target type's constructor, such as `int()`, `float()`, `str()`, `list()` or `bool()`. Conversion **creates a new object**; the original is not changed, and invalid input raises `ValueError` or `TypeError`.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is type conversion? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Variables & Data Types. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Variables & Data Types](/images/courses/c02/concept-02.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- Use constructors (`int`, `float`, `str`, `list`...) to convert.
- Conversion creates a new object; invalid input raises exceptions.
- `int()` truncates; `round()` uses half-to-even.
