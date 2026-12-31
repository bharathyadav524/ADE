---
id: c02-t025
title: "What is None?"
status: published
sample: false
difficulty: Beginner
version: 1.0.0
updated: 2026-12-09
tags: [python, variables-data-types, what-is-none]
objectives:
  - Give a short, accurate interview definition.
  - Explain how it works internally, with a diagram.
  - Apply it correctly in code and avoid common mistakes.
prerequisites: [c02-t024]
related: [c02-t026]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Rewritten with a textbook definition, topic-specific visual, verified code output and interview Q&A.
---

## Interview Question

**What is None?**

## Technical Definition

`None` is a built-in constant that represents **the absence of a value**. It is the only instance of the type `NoneType` (a **singleton**), so it should be compared using `is None`. Functions that do not explicitly return a value return `None`.

## Detailed Explanation

Where `None` appears:

- **Function results:** a function without `return`, or with a bare `return`, returns `None`.
- **Missing data:** `dict.get("missing")` returns `None` by default; JSON `null` becomes `None`; SQL `NULL` arrives as `None` through database drivers.
- **Optional parameters:** `def f(items=None)` signals "not provided".
- **Placeholders:** `result = None` before a value is computed.

Because there is exactly one `None` object, identity comparison (`is`) is both correct and fast. `== None` can be misleading because a class may override `__eq__`.

`None` is falsy, but `0`, `""` and `[]` are also falsy. Use `is None` when you need to tell "missing" apart from "empty" or "zero".

## Simple Explanation

`None` means *nothing is here yet* or *there is no answer*. It is different from zero or an empty text: zero is a number, while `None` means no number at all.

## Why It Matters

Handling `None` correctly prevents the very common `AttributeError: 'NoneType' object has no attribute ...` and helps distinguish missing data from valid zero or empty values.

## How It Works Internally

1. `log("saved")` prints the message and reaches the end without `return`.
2. Python returns the singleton `None` automatically.
3. `tags=None` is evaluated once, but `None` is immutable, so it is safe as a default.
4. Inside the function, `if tags is None:` creates a fresh list for each call.

## Visual Explanation

This diagram shows how **What is None?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  T["Python built-in types"] --> NUM["Numbers<br/>int, float, complex"]
  T --> SEQ["Sequences<br/>str, list, tuple, range"]
  T --> MAP["Mapping<br/>dict"]
  T --> SET["Sets<br/>set, frozenset"]
  T --> BOOL["bool<br/>True / False"]
  T --> NONE["NoneType<br/>None"]
```

## Real-World Example

A pipeline reads `customer.get("phone")`. For customers without a phone it gets `None`, and calling `.strip()` on it raises `AttributeError: 'NoneType' object has no attribute 'strip'`. The fix is `phone = (customer.get("phone") or "").strip()` or an explicit `if phone is not None:` check.

## Comparisons

| Value | Type | Meaning | Falsy? |
|---|---|---|---|
| `None` | `NoneType` | No value | Yes |
| `0` | `int` | The number zero | Yes |
| `""` | `str` | Empty text | Yes |
| `[]` | `list` | Empty collection | Yes |

## Practical Implementation

```python
def log(message):
    print(message)

result = log("saved")
print(result, type(result).__name__)

def add_tag(tag, tags=None):
    if tags is None:
        tags = []
    tags.append(tag)
    return tags

print(add_tag("a"), add_tag("b"))
```

## Expected Output

```text
saved
None NoneType
['a'] ['b']
```

This output was produced by running the code above with Python 3.

## Common Mistakes

- Writing `if x == None:` instead of `if x is None:`.
- Using `if not x:` when `0` or `""` are valid values.
- Forgetting to `return` a value, so the caller unexpectedly receives `None`.

## Troubleshooting

**`AttributeError: 'NoneType' object has no attribute 'x'`** means a variable you expected to hold an object holds `None`. Trace where it was assigned: a function missing `return`, a `.get()` on a missing key, a regex `re.match` that did not match, or an in-place method such as `list.sort()` (which returns `None`).

## Interview Questions

### Q: What is None in Python?
> level: Basic | type: Definition | exp: Fresher

The singleton constant of type `NoneType` that represents the absence of a value.

### Q: Why use `is None` instead of `== None`?
> level: Intermediate | type: Comparison | exp: 1–2 years

`None` is a singleton, so identity is the precise test. `==` calls `__eq__`, which a class can override, and it is slightly slower.

### Q: Why does `numbers = numbers.sort()` lose your data?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

`list.sort()` sorts in place and returns `None`, so the name is rebound to `None`. Use `numbers.sort()` alone or `numbers = sorted(numbers)`.

## Practice

1. Write a function that returns nothing and print its result.
2. Use `dict.get` with and without a default value.
3. Fix `def add(x, items=[])` using `None`.

## Guided Textbook Review

**Definition to remember:** `None` is a built-in constant that represents **the absence of a value**. It is the only instance of the type `NoneType` (a **singleton**), so it should be compared using `is None`. Functions that do not explicitly return a value return `None`.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is None? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Variables & Data Types. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Variables & Data Types](/images/courses/c02/concept-02.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- `None` means no value; it is the only `NoneType` object.
- Test with `is None` / `is not None`.
- Functions without `return` return `None`.
