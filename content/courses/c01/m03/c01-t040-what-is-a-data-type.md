---
id: c01-t040
title: "What is a Data Type?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [programming, data-types, python]
objectives:
  - "Define a data type."
  - "List Python's core data types and their uses."
  - "Convert types safely when reading data."
prerequisites: [c01-t039]
related: [c01-t041]
glossary:
  - term: "Data type"
    definition: "A classification of a value that defines what it can store and which operations are allowed on it."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Data Type?**

## Technical Definition

A **data type** defines the **kind of value** a piece of data holds, how it is stored in memory and which operations are allowed on it. Python's built-in types include `int`, `float`, `str`, `bool`, `NoneType`, `list`, `tuple`, `dict` and `set`. Databases and file formats have their own types such as `INT`, `DECIMAL(10,2)`, `VARCHAR`, `DATE`.

## Simple Explanation

The type tells the computer how to treat a value. `"10" + "5"` joins text into `"105"`; `10 + 5` adds numbers to `15`. Same symbols, different types, different results.

## Why It Matters

Type problems are one of the most common data pipeline bugs: amounts read from CSV as text, dates stored as strings, IDs with leading zeros turned into numbers (`007` → `7`), and floating-point rounding in money columns. Schemas in Spark, Parquet and SQL exist to control types.

## How It Works Internally

1. Every value in Python is an object that knows its type (`type(x)`).
2. The type decides allowed operations: `+` adds ints but joins strings.
3. Python is **dynamically typed** (types are checked at run time) and **strongly typed** (`"5" + 5` is an error, not silently converted).
4. When reading files, everything arrives as text; you **cast** to the correct type (`int()`, `float()`, `Decimal`, `date.fromisoformat`).

## Visual Explanation

![Python data types](images/courses/c01/python-data-types.svg "Python data types")

## Practical Implementation

Try it yourself:

```python
from decimal import Decimal
from datetime import date

row = {"id": "007", "amount": "499.90", "qty": "3", "order_date": "2026-12-31", "paid": "true"}

amount = Decimal(row["amount"])
qty = int(row["qty"])
print("Text join:", row["qty"] + row["qty"])
print("Number add:", qty + qty)
print("Total:", amount * qty, type(amount * qty).__name__)
print("Date:", date.fromisoformat(row["order_date"]).strftime("%d %b %Y"))
print("Keep id as text:", row["id"], "| as int:", int(row["id"]))
print("Float rounding:", 0.1 + 0.2)
```

## Expected Output

```output
Text join: 33
Number add: 6
Total: 1499.70 Decimal
Date: 31 Dec 2026
Keep id as text: 007 | as int: 7
Float rounding: 0.30000000000000004
```

## Comparisons

| Python | SQL | Use for |
|---|---|---|
| `int` | `INT`, `BIGINT` | Counts, IDs that are truly numbers |
| `float` | `FLOAT` | Measurements, scientific values |
| `Decimal` | `DECIMAL(p,s)` | Money (exact) |
| `str` | `VARCHAR` | Names, codes, IDs with leading zeros |
| `bool` | `BIT` / `BOOLEAN` | Flags |
| `date` | `DATE` | Calendar dates |

## Common Mistakes

- Using `float` for money — `0.1 + 0.2` is not exactly `0.3`. Use `Decimal` / `DECIMAL`.
- Converting codes like PIN codes or `007` to numbers and losing leading zeros.
- `bool("false")` is `True` (any non-empty string is truthy) — parse text flags explicitly.
- Letting tools guess schemas (infer) in production; define schemas explicitly.

## Interview Questions

### Q: What is a data type?
> level: Basic | type: Definition | exp: Fresher

A classification of data that defines what values it can hold, how it is stored and which operations are valid. Examples: int, float, str, bool in Python; INT, VARCHAR, DATE in SQL.

### Q: Why should money not be stored as float?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Floats are binary approximations, so many decimal values cannot be stored exactly (`0.1 + 0.2 = 0.30000000000000004`). Errors add up across millions of rows. Use Decimal in Python and DECIMAL(p,s) in databases.

### Q: What is the difference between dynamic and static typing?
> level: Intermediate | type: Comparison | exp: 1–2 years

In static typing (Java, C#, Scala) variable types are declared and checked at compile time. In dynamic typing (Python) types belong to values and are checked at run time. Python is still strongly typed: it will not silently add a string to an int.

## Practice

1. Read `"12.50"` and `"4"` as text, convert them and calculate the total with Decimal.
2. Write a function that converts "yes"/"no" text to True/False safely.

## Summary

- A data type defines **what a value is and what you can do with it**.
- Cast text input to the right types deliberately.
- Use **Decimal for money** and **str for codes with leading zeros**.
