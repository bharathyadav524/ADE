---
id: c02-t018
title: "What is dynamic typing?"
status: published
sample: false
difficulty: Intermediate
version: 1.0.0
updated: 2026-12-09
tags: [python, variables-data-types, what-is-dynamic-typing]
objectives:
  - Give a short, accurate interview definition.
  - Explain how it works internally, with a diagram.
  - Apply it correctly in code and avoid common mistakes.
prerequisites: [c02-t017]
related: [c02-t019]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Rewritten with a textbook definition, topic-specific visual, verified code output and interview Q&A.
---

## Interview Question

**What is dynamic typing?**

## Technical Definition

**Dynamic typing** means Python checks types **at runtime**, and types belong to objects rather than to variables. The same name can refer to an `int` now and a `str` later. Python is also **strongly typed**: it does not silently convert unrelated types, so `"1" + 1` raises `TypeError`.

## Detailed Explanation

Two separate questions describe a language's type system:

| Question | Python's answer |
|---|---|
| **When** are types checked? | At runtime, when the operation executes (dynamic) |
| **How strictly** are mixed types handled? | Strictly; no implicit text-to-number conversion (strong) |

At runtime, each operation asks the object's type whether it supports the operation. For `a + b`, Python calls the `__add__` method of `type(a)`. If neither side supports the operation, Python raises `TypeError`.

**Type hints** such as `def area(r: float) -> float` are optional annotations. The interpreter does not enforce them; tools such as mypy check them before running.

## Simple Explanation

In Python you never write the type of a variable. You write `value = 10`, and later `value = "ten"` is allowed. Python only complains when you try an operation that does not make sense for the current object, such as adding text to a number.

## Why It Matters

Dynamic typing makes Python quick to write and flexible. It also means some type errors are only found when that line runs, so tests and type checkers become important in larger projects.

## How It Works Internally

1. `value = 10` binds `value` to an `int` object.
2. `value = "ten"` rebinds the same name to a `str` object. No error occurs.
3. For `"1" + 1`, Python looks up `str.__add__` with an `int`; it is not supported.
4. Python then tries `int.__radd__` with a `str`; also not supported, so `TypeError` is raised at runtime.

## Visual Explanation

```mermaid
flowchart TB
  S1["value = 10"] --> T1["value → int object"]
  T1 --> S2["value = 'ten'"]
  S2 --> T2["value → str object"]
  T2 --> S3["'1' + 1 evaluated at runtime"]
  S3 --> C{"Do str or int support this + ?"}
  C -- "No" --> E["TypeError raised"]
```

The type follows the **object**. The check happens only when the operation is executed.

## Real-World Example

An API sometimes returns `"quantity": "5"` as text instead of a number. Code doing `quantity * price` raises a `TypeError` only when that response arrives. Converting explicitly with `int()` and validating the input prevents the failure.

## Comparisons

| | Dynamic + strong (Python) | Static + strong (Java) | Dynamic + weak (JavaScript) |
|---|---|---|---|
| Type check time | Runtime | Compile time | Runtime |
| `"1" + 1` | `TypeError` | Compile error | `"11"` |
| Name can change type | Yes | No | Yes |

## Practical Implementation

```python
value = 10
print(type(value).__name__)
value = "ten"
print(type(value).__name__)
try:
    print("1" + 1)
except TypeError as error:
    print("TypeError:", error)
```

## Expected Output

```text
int
str
TypeError: can only concatenate str (not "int") to str
```

This output was produced by running the code above with Python 3.

## Common Mistakes

- Confusing dynamic typing with weak typing. Python is dynamic **and** strong.
- Assuming type hints are enforced at runtime.
- Reusing one variable name for different types, which makes code hard to read.

## Troubleshooting

For `TypeError: unsupported operand type(s)`, print `type()` of each operand just before the failing line, find where the unexpected type was created (often input, CSV or JSON data), and convert or validate it there.

## Interview Questions

### Q: What is dynamic typing?
> level: Basic | type: Definition | exp: Fresher

Types are checked at runtime and belong to objects, so a variable can refer to objects of different types over time.

### Q: Is Python strongly or weakly typed?
> level: Intermediate | type: Comparison | exp: 1–2 years

Strongly typed. It does not implicitly convert unrelated types; `"1" + 1` raises `TypeError`. Only related numeric types are promoted automatically.

### Q: How do teams reduce runtime type errors in large Python codebases?
> level: Advanced | type: Production engineering | exp: 3–4 years

Add type hints and run a static checker such as mypy in CI, validate external data at boundaries (for example with dataclasses or validation libraries), and cover critical paths with tests.

## Practice

1. Rebind one name to an `int`, `float` and `str`, printing `type()` each time.
2. Write a function with type hints and call it with the wrong type. Observe that Python does not stop you.
3. Explain why `"3" * 2` works but `"3" + 2` fails.

## Guided Textbook Review

**Definition to remember:** **Dynamic typing** means Python checks types **at runtime**, and types belong to objects rather than to variables. The same name can refer to an `int` now and a `str` later. Python is also **strongly typed**: it does not silently convert unrelated types, so `"1" + 1` raises `TypeError`.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is dynamic typing? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Variables & Data Types. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Variables & Data Types](/images/courses/c02/concept-02.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- Types are checked at runtime and belong to objects.
- Python is dynamically **and** strongly typed.
- Type hints document types but are not enforced by the interpreter.
