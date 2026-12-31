---
id: c01-t048
title: "What is an Argument?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [programming, functions, arguments]
objectives:
  - "Define arguments."
  - "Use positional and keyword arguments correctly."
  - "Unpack lists and dicts into calls."
prerequisites: [c01-t047]
related: [c01-t049]
glossary:
  - term: "Argument"
    definition: "The actual value passed to a function when it is called."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is an Argument?**

## Technical Definition

An **argument** is the **actual value passed to a function at call time**. Arguments can be **positional** (matched by order) or **keyword** (matched by name: `mode="overwrite"`). Python can also unpack a sequence with `*` and a dict with `**` into arguments. Python passes arguments by **object reference** ("pass by assignment").

## Simple Explanation

If parameters are empty slots on a form, arguments are what you write in them: "Name: Bharath, Amount: 500".

## Why It Matters

Calling library functions correctly is mostly about arguments: `pd.read_csv(path, sep="|", dtype={"id": str})`, `spark.read.option("header", True)`. Keyword arguments make calls self-explaining and safe against order mistakes.

## How It Works Internally

1. The caller evaluates each argument expression.
2. Positional arguments fill parameters left to right.
3. Keyword arguments fill parameters by name.
4. The function receives references to the same objects — mutating a list argument changes the caller's list.

## Visual Explanation

![Arguments are the real values at call time](images/courses/c01/function-anatomy.svg "Arguments are the real values at call time")

## Practical Implementation

Try it yourself:

```python
def transfer(amount, from_acct, to_acct):
    return f"{amount} from {from_acct} to {to_acct}"

print(transfer(500, "A1", "B2"))                          # positional
print(transfer(to_acct="B2", amount=500, from_acct="A1")) # keyword

args = [700, "C3", "D4"]
kwargs = {"amount": 900, "from_acct": "E5", "to_acct": "F6"}
print(transfer(*args))
print(transfer(**kwargs))

def add_audit(row):
    row["loaded"] = True          # mutates caller's dict
record = {"id": 1}
add_audit(record)
print(record)
```

## Expected Output

```output
500 from A1 to B2
500 from A1 to B2
700 from C3 to D4
900 from E5 to F6
{'id': 1, 'loaded': True}
```

## Comparisons

| Parameter | Argument |
|---|---|
| In the definition | In the call |
| A name / placeholder | A real value |
| `def f(amount)` | `f(500)` |

## Common Mistakes

- Positional arguments in the wrong order (swapping from/to account).
- Positional argument after a keyword argument → `SyntaxError`.
- Unexpected mutation of a list/dict argument inside a function.

## Interview Questions

### Q: What is an argument?
> level: Basic | type: Definition | exp: Fresher

The actual value supplied to a function when calling it, e.g. `500` in `apply_discount(500)`.

### Q: What is the difference between a parameter and an argument?
> level: Basic | type: Comparison | exp: Fresher

A parameter is the variable name in the function definition; an argument is the actual value passed in the call. Parameter = slot, argument = value.

### Q: Is Python pass-by-value or pass-by-reference?
> level: Intermediate | type: Internal working | exp: 1–2 years

Neither exactly: it is pass-by-object-reference. The function gets a reference to the same object. Mutating a mutable object (list, dict) is visible to the caller; rebinding the parameter name inside the function is not.

## Practice

1. Call `transfer` with mixed positional and keyword arguments.
2. Write a function that appends to a copy of its list argument instead of the original.

## Summary

- Arguments = **actual values** in a call.
- Positional by order, keyword by name.
- Mutable arguments can be changed by the function.
