---
id: c02-t019
title: "What is an object reference?"
status: published
sample: false
difficulty: Intermediate
version: 1.0.0
updated: 2026-12-09
tags: [python, variables-data-types, what-is-an-object-reference]
objectives:
  - Give a short, accurate interview definition.
  - Explain how it works internally, with a diagram.
  - Apply it correctly in code and avoid common mistakes.
prerequisites: [c02-t018]
related: [c02-t020]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Rewritten with a textbook definition, topic-specific visual, verified code output and interview Q&A.
---

## Interview Question

**What is an object reference?**

## Technical Definition

An **object reference** is the link that lets a name, list slot, dictionary value or attribute reach an object. Python always works with references: assignment copies the reference, and function calls pass references to the same objects (often called **call by object reference** or **call by sharing**).

## Detailed Explanation

References are everywhere in Python:

- A **name** in a namespace holds a reference.
- A **list** stores references to its elements, not the elements themselves.
- A **dictionary** stores references to its keys and values.
- A **function parameter** receives a reference to the argument object.

Because a function parameter refers to the **same** object as the caller's argument:

1. **Mutating** that object inside the function (for example `items.append(x)`) is visible to the caller.
2. **Rebinding** the parameter (for example `items = []`) only changes the local name and does not affect the caller.

This is neither classic call-by-value nor call-by-reference.

## Simple Explanation

A reference is like a delivery address. Giving someone the address does not give them a copy of the house; they can go there and rearrange the furniture. If they write a new address on their own paper, your house is unaffected.

## Why It Matters

Most surprising Python bugs with lists and dictionaries come from shared references, especially in function calls and default arguments.

## How It Works Internally

1. The caller binds `bag` to a list `['book']`.
2. Calling `add_item(bag)` binds parameter `items` to the **same** list.
3. `items.append('pen')` mutates that list, so `bag` sees `['book', 'pen']`.
4. In `rebind(bag)`, `items = ['new']` points only the local name to a new list. `bag` is unchanged.

## Visual Explanation

This diagram shows how **What is an object reference?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph NAMES["Names (references)"]
    A["a"]
    B["b"]
    C["c"]
  end
  subgraph HEAP["Objects in memory"]
    L["list object id=0x7f1<br/>[1, 2, 3]"]
    N["int object<br/>10"]
  end
  A --> L
  B --> L
  C --> N
  NOTE["a is b -> True (same object)<br/>a.append(4) also changes b"] -.-> L
```

## Real-World Example

A data-cleaning function receives a list of records and removes invalid rows with `records.remove(row)`. The caller's original list is silently changed. A safer design returns a new filtered list: `return [r for r in records if is_valid(r)]`.

## Comparisons

| Model | Function receives | Can change caller's object? | Can rebind caller's name? |
|---|---|---|---|
| Call by value (C ints) | A copy of the value | No | No |
| Call by reference (C++ `&`) | An alias of the variable | Yes | Yes |
| **Python (call by sharing)** | A reference to the same object | Yes, if mutable | No |

## Practical Implementation

```python
def add_item(items):
    items.append("pen")

def rebind(items):
    items = ["new"]

bag = ["book"]
add_item(bag)
print(bag)
rebind(bag)
print(bag)
```

## Expected Output

```text
['book', 'pen']
['book', 'pen']
```

This output was produced by running the code above with Python 3.

## Common Mistakes

- Expecting a function to receive a copy of a list.
- Expecting `items = []` inside a function to clear the caller's list. Use `items.clear()` if that is the goal.
- Using a mutable default argument such as `def f(items=[])`, which shares one list across calls.

## Troubleshooting

If a caller's list or dictionary changes unexpectedly, search the called functions for in-place operations (`append`, `extend`, `sort`, `remove`, `pop`, `update`, item assignment). Pass a copy or return a new object instead.

## Interview Questions

### Q: What is an object reference in Python?
> level: Basic | type: Definition | exp: Fresher

It is the link from a name or container slot to an object. Python manipulates objects only through references.

### Q: Is Python call by value or call by reference?
> level: Intermediate | type: Comparison | exp: 1–2 years

Neither. It is call by object reference (call by sharing): the function gets a reference to the same object. It can mutate that object, but rebinding the parameter does not affect the caller's name.

### Q: Why is `def add(x, items=[])` a bug?
> level: Advanced | type: Troubleshooting | exp: 3–4 years

The default list is created once, when the function is defined, and the same reference is reused on every call, so items accumulate. Use `items=None` and create a new list inside the function.

## Practice

1. Write a function that removes duplicates from a list in place, and another that returns a new list. Compare the caller's list after each.
2. Demonstrate the mutable default argument bug and fix it.
3. Explain the difference between `items.clear()` and `items = []` inside a function.

## Guided Textbook Review

**Definition to remember:** An **object reference** is the link that lets a name, list slot, dictionary value or attribute reach an object. Python always works with references: assignment copies the reference, and function calls pass references to the same objects (often called **call by object reference** or **call by sharing**).

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is an object reference? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Variables & Data Types. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Variables & Data Types](/images/courses/c02/concept-02.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- Names and containers hold references, not values.
- Functions receive references to the caller's objects.
- Mutation is shared; rebinding is local.
