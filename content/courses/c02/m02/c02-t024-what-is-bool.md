---
id: c02-t024
title: "What is bool?"
status: published
sample: false
difficulty: Beginner
version: 1.0.0
updated: 2026-12-09
tags: [python, variables-data-types, what-is-bool]
objectives:
  - Give a short, accurate interview definition.
  - Explain how it works internally, with a diagram.
  - Apply it correctly in code and avoid common mistakes.
prerequisites: [c02-t023]
related: [c02-t025]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Rewritten with a textbook definition, topic-specific visual, verified code output and interview Q&A.
---

## Interview Question

**What is bool?**

## Technical Definition

`bool` is Python's **Boolean type**, with exactly two values: `True` and `False`. It is a **subclass of `int`**, so `True == 1` and `False == 0`. Comparisons return `bool`, and any object can be tested for **truthiness** with `bool(obj)`.

## Detailed Explanation

**Truthiness rules.** These objects are *falsy*; almost everything else is *truthy*:

| Falsy value | Type |
|---|---|
| `False`, `None` | bool, NoneType |
| `0`, `0.0`, `0j` | numbers |
| `""`, `[]`, `()`, `{}`, `set()`, `range(0)` | empty collections |

Python decides truthiness by calling `__bool__()`, or `__len__()` if `__bool__` is not defined.

**`and` / `or` return operands, not necessarily `True`/`False`:**

- `a and b` returns `a` if `a` is falsy, otherwise `b`.
- `a or b` returns `a` if `a` is truthy, otherwise `b`.

They also **short-circuit**: the second operand is not evaluated if the result is already known. `not x` always returns a real `bool`.

## Simple Explanation

A `bool` answers yes/no questions: is the user active? Is the list empty? Python also treats empty things (`""`, `[]`, `0`) as "no" and non-empty things as "yes" inside `if` statements.

## Why It Matters

Every `if`, `while` and filter depends on Boolean logic. Misunderstanding truthiness causes bugs such as treating `0` as missing data.

## How It Works Internally

1. `if items:` calls `bool(items)`.
2. For a list, Python uses `len(items)`; length 0 is falsy.
3. `name or "Guest"` returns `name` if it is a non-empty string, otherwise `"Guest"`.
4. `check() and save()` calls `save()` only if `check()` returned a truthy value.

## Visual Explanation

```mermaid
flowchart TD
  A["bool(obj)"] --> B{"Has __bool__?"}
  B -- "Yes" --> C["Use __bool__() result"]
  B -- "No" --> D{"Has __len__?"}
  D -- "Yes" --> E{"len(obj) == 0?"}
  E -- "Yes" --> F["False"]
  E -- "No" --> G["True"]
  D -- "No" --> G
```

This is the exact order Python uses to decide whether any object counts as true or false.

## Real-World Example

`discount = user_discount or 10` is meant to apply a default of 10 when no discount is given. But if a user's discount is a valid `0`, it is falsy, so they wrongly get 10. Use `discount = 10 if user_discount is None else user_discount`.

## Comparisons

| Expression | Result | Why |
|---|---|---|
| `bool([0])` | `True` | Non-empty list |
| `bool("False")` | `True` | Non-empty string |
| `True + True` | `2` | `bool` is an `int` |
| `0 or "default"` | `"default"` | `or` returns an operand |

## Practical Implementation

```python
print(isinstance(True, int), True + True)
print(bool(0), bool(""), bool([0]), bool("False"))
print(5 > 3 and "yes")
print(0 or "default")
```

## Expected Output

```text
True 2
False False True True
yes
default
```

This output was produced by running the code above with Python 3.

## Common Mistakes

- Using `or` for defaults when `0`, `""` or `[]` are valid values.
- Expecting `bool("False")` to be `False`.
- Writing `if x == True:` instead of `if x:`.

## Troubleshooting

If a valid zero value is being replaced by a default, look for `x or default` or `if not x:`. Replace them with explicit `is None` checks.

## Interview Questions

### Q: What is bool in Python?
> level: Basic | type: Definition | exp: Fresher

The Boolean type with values `True` and `False`; it is a subclass of `int`.

### Q: What is truthiness?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Every object can be evaluated in a Boolean context. Zero numbers, `None`, `False` and empty collections are falsy; most other objects are truthy. Python uses `__bool__` or `__len__`.

### Q: What does `a or b` return?
> level: Intermediate | type: Internal working | exp: 1–2 years

The first truthy operand, or the last operand if none is truthy. It short-circuits, so `b` is evaluated only when `a` is falsy.

## Practice

1. Predict and check `bool(" ")`, `bool(0.0)`, `bool({})`.
2. Rewrite `limit = user_limit or 100` so that `0` is allowed.
3. Show short-circuiting with a function that prints when called.

## Guided Textbook Review

**Definition to remember:** `bool` is Python's **Boolean type**, with exactly two values: `True` and `False`. It is a **subclass of `int`**, so `True == 1` and `False == 0`. Comparisons return `bool`, and any object can be tested for **truthiness** with `bool(obj)`.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is bool? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Variables & Data Types. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Variables & Data Types](/images/courses/c02/concept-02.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- `bool` has two values and subclasses `int`.
- Falsy: `None`, `False`, zeros and empty collections.
- `and`/`or` short-circuit and return operands.
