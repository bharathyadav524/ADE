---
id: c01-t039
title: "What is a Variable?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [programming, variables, python]
objectives:
  - "Define a variable."
  - "Explain how Python names refer to objects."
  - "Follow naming rules and avoid common bugs."
prerequisites: [c01-t038]
related: [c01-t040]
glossary:
  - term: "Variable"
    definition: "A named reference to a value stored in memory that a program can read and change."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Variable?**

## Technical Definition

A **variable** is a **named reference to a value stored in memory**. In Python, a variable is a name bound to an object; assignment (`=`) binds the name to an object, and the object carries the type. In statically typed languages (Java, C#), a variable is declared with a fixed type.

## Simple Explanation

A variable is a label on a box. `city = "Hyderabad"` puts the label `city` on a box holding "Hyderabad". Later you can say `city` instead of repeating the value, and you can move the label to a different box.

## Why It Matters

Every pipeline uses variables: file paths, batch dates, row counts, connection settings. In Azure Data Factory there are pipeline **variables**; in Databricks there are widgets. Clear names make code reviewable; reusing the same variable incorrectly causes silent bugs.

## How It Works Internally

1. Python evaluates the right side of `=` and creates (or finds) an object in memory.
2. It binds the name on the left to that object in the current namespace.
3. Reading the name looks it up and returns the object.
4. Re-assigning binds the name to a different object; the old one is freed when nothing references it.
5. Two names can refer to the **same** mutable object — changing it through one name is visible through the other.

## Visual Explanation

![Names point to objects in memory](images/courses/c01/variable-binding.svg "Names point to objects in memory")

## Practical Implementation

Try it yourself:

```python
batch_date = "2026-12-31"
rows_loaded = 120
rows_loaded = rows_loaded + 30          # rebinding to a new int
print(batch_date, rows_loaded)

a = [1, 2]
b = a              # same list, two names
b.append(3)
print("a:", a, "| same object:", a is b)

c = a.copy()       # a separate list
c.append(4)
print("a:", a, "| c:", c)
```

## Expected Output

```output
2026-12-31 150
a: [1, 2, 3] | same object: True
a: [1, 2, 3] | c: [1, 2, 3, 4]
```

## Comparisons

| Variable | Constant |
|---|---|
| Value may change | Value should not change |
| `rows_loaded = 0` | `MAX_RETRIES = 3` (UPPER_CASE by convention in Python) |

## Common Mistakes

- Unclear names like `x`, `data2`, `temp` — use `customer_count`, `input_path`.
- Two names sharing one list or dict, then changing it by mistake; use `.copy()`.
- Using a variable before assigning it → `NameError`.
- Shadowing built-ins: `list = [...]` breaks `list()` later.

## Interview Questions

### Q: What is a variable?
> level: Basic | type: Definition | exp: Fresher

A named reference to a value in memory. In Python, `x = 5` binds the name `x` to an int object 5; the program uses the name to read or change what it refers to.

### Q: What happens in memory when you write `b = a` for a list?
> level: Intermediate | type: Internal working | exp: 1–2 years

No new list is created. Both names refer to the same list object, so `b.append(3)` also changes what `a` shows. Use `a.copy()` or `list(a)` for a shallow copy, or `copy.deepcopy` for nested data.

### Q: What is the difference between local and global variables?
> level: Intermediate | type: Conceptual | exp: 1–2 years

A local variable is created inside a function and exists only while it runs. A global variable is defined at module level and visible across functions. Prefer passing values as parameters instead of changing globals, which makes code harder to test.

## Practice

1. Create variables for a file name and row count and print a sentence with them.
2. Show with `is` that two names refer to the same dict, then break the link with `.copy()`.

## Summary

- A variable is a **name bound to a value**.
- Assignment rebinds; mutable objects can be **shared** by many names.
- Use clear, descriptive `snake_case` names.
