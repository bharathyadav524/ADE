---
id: c01-t046
title: "What is a Function?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [programming, functions, python]
objectives:
  - "Define and call a function."
  - "Explain return values and scope."
  - "Write small, reusable, testable functions."
prerequisites: [c01-t045]
related: [c01-t047]
glossary:
  - term: "Function"
    definition: "A named, reusable block of code that takes inputs (parameters), performs a task and can return a result."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Function?**

## Technical Definition

A **function** is a named, reusable block of code that performs one task. It is defined once (`def name(params):`), can accept inputs through **parameters**, and returns a result with `return` (or `None` if there is no return). Calling the function executes its body with the supplied arguments.

## Simple Explanation

A function is a machine: put ingredients in, get a result out. Write `apply_discount` once and use it a hundred times instead of repeating the formula.

## Why It Matters

Clean pipelines are built from small functions: `read_file()`, `clean_names()`, `validate()`, `write_table()`. Small functions are easier to test, reuse and debug. Spark UDFs, SQL functions and Azure Functions all build on the same idea.

## How It Works Internally

1. `def` creates a function object and binds it to the name.
2. A call creates a new **local scope** (stack frame) and binds arguments to parameters.
3. The body runs; local variables exist only inside this call.
4. `return` sends a value back and ends the call; the frame is discarded.

## Visual Explanation

![Definition, call and return value](images/courses/c01/function-anatomy.svg "Definition, call and return value")

## Practical Implementation

Try it yourself:

```python
def apply_discount(price, percent=10):
    """Return the price after a percentage discount."""
    if not 0 <= percent <= 100:
        raise ValueError("percent must be 0-100")
    return round(price - price * percent / 100, 2)

print(apply_discount(500, 20))
print(apply_discount(999.99))
print(apply_discount.__doc__)

def log_only(msg):
    print("LOG:", msg)

print("Returned:", log_only("no return statement"))
```

## Expected Output

```output
400.0
899.99
Return the price after a percentage discount.
LOG: no return statement
Returned: None
```

## Comparisons

| Function | Method |
|---|---|
| Stand-alone: `len(x)` | Belongs to an object: `name.upper()` |
| Defined with `def` at module level | Defined inside a class |

## Common Mistakes

- Functions doing too much — split them so each does one thing.
- Printing instead of returning; callers cannot reuse a printed value.
- Mutable default arguments: `def f(items=[])` shares one list across calls; use `None`.

## Interview Questions

### Q: What is a function?
> level: Basic | type: Definition | exp: Fresher

A named reusable block of code that performs a task, accepts inputs as parameters and can return a value.

### Q: What does a function return if it has no return statement?
> level: Basic | type: Conceptual | exp: Fresher

`None`.

### Q: Why is `def f(x, items=[])` dangerous?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

The default list is created once when the function is defined and shared across all calls, so items accumulate between calls. Use `items=None` then `items = [] if items is None else items`.

## Practice

1. Write `to_celsius(f)` and test with 98.6.
2. Write a function that returns both min and max of a list.

## Summary

- Functions = **reusable, named logic**.
- Inputs via parameters, output via `return`.
- Keep them small and single-purpose.
