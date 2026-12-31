---
id: c02-t020
title: "What is id() and is?"
status: published
sample: false
difficulty: Intermediate
version: 1.0.0
updated: 2026-12-09
tags: [python, variables-data-types, what-is-id-and-is]
objectives:
  - Give a short, accurate interview definition.
  - Explain how it works internally, with a diagram.
  - Apply it correctly in code and avoid common mistakes.
prerequisites: [c02-t019]
related: [c02-t021]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Rewritten with a textbook definition, topic-specific visual, verified code output and interview Q&A.
---

## Interview Question

**What is id() and is?**

## Technical Definition

`id(obj)` returns an integer that **uniquely identifies an object during its lifetime**. The `is` operator checks whether two references point to the **same object** (identity), while `==` checks whether two objects have **equal values**. In CPython, `id()` happens to be the object's memory address, but that is an implementation detail.

## Detailed Explanation

| Check | Question it answers | Implemented by |
|---|---|---|
| `a is b` | Are these the same object? | Identity comparison (cannot be overridden) |
| `a == b` | Do these objects have equal values? | The type's `__eq__` method |
| `id(a) == id(b)` | Same as `is` while both objects exist | Built-in `id()` |

Important rules:

- Two different objects can be equal (`==` is `True`) while `is` is `False`.
- After an object is destroyed, its `id` may be reused by a new object.
- CPython caches some immutable objects (for example small integers from -5 to 256 and some strings), so `is` can appear to work for equal values. **Never rely on this**; use `==` for value comparison.
- Use `is` for singletons: `x is None`, `x is True` (rarely needed), sentinel objects.

## Simple Explanation

`==` asks: *do these two look the same?* `is` asks: *are these literally the same thing?* Two printed copies of a document are equal (`==`) but not the same sheet of paper (`is`).

## Why It Matters

Using `is` instead of `==` produces bugs that appear only for some values. Understanding identity also explains shared references and copying.

## How It Works Internally

1. `a = [1, 2]` and `b = [1, 2]` create two separate list objects with equal values.
2. `a == b` calls `list.__eq__`, which compares elements, so it returns `True`.
3. `a is b` compares identities; they are different objects, so it returns `False`.
4. `c = a` binds another name to the same object, so `a is c` is `True` and `id(a) == id(c)`.

## Visual Explanation

Concept map for **What is id() and is?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Python Programming: Beginner to Advanced<br/>module: Variables & Data Types"] --> T(["What is id() and is?"])
  T --> D["What it is<br/>id(obj) returns an integer that<br/>uniquely identifies an object<br/>during its lifetime."]
  T --> W["Why it matters<br/>Using is instead of == produces<br/>bugs that appear only for some<br/>values."]
  D --> E["Real example<br/>Checking if response is None: is<br/>the correct way to test for a<br/>missing API response."]
  D --> M["Watch out<br/>Using is to compare numbers or<br/>strings."]
```

## Real-World Example

Checking `if response is None:` is the correct way to test for a missing API response. Checking `if status is "active":` is a bug: it may work in testing because of string caching and fail with data read from a file. Use `status == "active"`.

## Comparisons

| Expression | Result | Reason |
|---|---|---|
| `[1, 2] == [1, 2]` | `True` | Equal values |
| `[1, 2] is [1, 2]` | `False` | Two different objects |
| `None is None` | `True` | `None` is a singleton |
| `x is None` vs `x == None` | Prefer `is` | `==` can be overridden by a class |

## Practical Implementation

```python
a = [1, 2]
b = [1, 2]
c = a
print(a == b, a is b)
print(a is c, id(a) == id(c))
x = None
print(x is None)
```

## Expected Output

```text
True False
True True
True
```

This output was produced by running the code above with Python 3.

## Common Mistakes

- Using `is` to compare numbers or strings.
- Assuming `id()` values stay unique after an object is deleted.
- Writing `== None` instead of `is None`.

## Troubleshooting

If a comparison works for small numbers but fails for large ones (for example `x is 1000`), you are using `is` for value comparison. Replace it with `==`. Python 3.8+ also warns: `SyntaxWarning: "is" with a literal`.

## Interview Questions

### Q: What is the difference between `is` and `==`?
> level: Basic | type: Comparison | exp: Fresher

`is` checks identity (same object). `==` checks value equality using `__eq__`.

### Q: What does `id()` return?
> level: Intermediate | type: Internal working | exp: 1–2 years

An integer unique and constant for the object during its lifetime. In CPython it is the memory address, but code must not depend on that.

### Q: Why might `a is b` be True for `a = 256; b = 256` but not for larger numbers?
> level: Advanced | type: Internal working | exp: 3–4 years

CPython pre-creates and reuses small integers from -5 to 256, so both names refer to the same cached object. Larger integers may be separate objects. This is an implementation detail, which is why `==` must be used for values.

## Practice

1. Create two equal dictionaries and compare them with `==` and `is`.
2. Show that `c = a` makes `a is c` true.
3. Explain why `if value is None:` is preferred.

## Guided Textbook Review

**Definition to remember:** `id(obj)` returns an integer that **uniquely identifies an object during its lifetime**. The `is` operator checks whether two references point to the **same object** (identity), while `==` checks whether two objects have **equal values**. In CPython, `id()` happens to be the object's memory address, but that is an implementation detail.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is id() and is? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Variables & Data Types. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Variables & Data Types](/images/courses/c02/concept-02.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- `is` = same object; `==` = equal value.
- `id()` is unique only during an object's lifetime.
- Use `is` for `None` and `==` for everything else.
