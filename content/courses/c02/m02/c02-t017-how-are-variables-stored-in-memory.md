---
id: c02-t017
title: "How are variables stored in memory?"
status: published
sample: false
difficulty: Intermediate
version: 1.0.0
updated: 2026-12-09
tags: [python, variables-data-types, how-are-variables-stored-in-memory]
objectives:
  - Give a short, accurate interview definition.
  - Explain how it works internally, with a diagram.
  - Apply it correctly in code and avoid common mistakes.
prerequisites: [c02-t016]
related: [c02-t018]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Rewritten with a textbook definition, topic-specific visual, verified code output and interview Q&A.
---

## Interview Question

**How are variables stored in memory?**

## Technical Definition

Python does not store values inside variables. Each value is an **object** in memory with an identity, a type and a value, and a variable is a **reference** from a name to that object. In CPython, objects are allocated on a private heap and freed through **reference counting** plus a **cyclic garbage collector**.

## Detailed Explanation

Every Python object has three properties:

| Property | Meaning | How to inspect |
|---|---|---|
| Identity | Which object it is; unchanged for its lifetime | `id(obj)`, `is` |
| Type | What operations it supports | `type(obj)` |
| Value | The data it represents | Printing or comparing with `==` |

The namespace stores only references. Several names, and several container slots, can refer to the same object.

In CPython, every object keeps a **reference count**. Binding a name or storing the object in a list increases the count; removing the reference decreases it. When the count reaches zero, the memory is released immediately. Objects that refer to each other in a cycle never reach zero, so a separate **cyclic garbage collector** finds and frees unreachable cycles.

## Simple Explanation

Imagine labels and parcels. The parcel is the object and the label is the name. Two labels can be stuck on the same parcel. If you open the parcel through one label and add something, the other label sees the change because it is the same parcel. When no labels are left, Python throws the parcel away.

## Why It Matters

This explains why `b = a` does not copy a list, why changing a list inside a function changes the caller's list, and how Python frees memory automatically.

## How It Works Internally

1. `scores = [10, 20]` creates a list object on the heap and binds `scores` to it (reference count 1).
2. `backup = scores` binds a second name to the **same** list (reference count 2). No copy is made.
3. `backup.append(30)` changes that single list, so `scores` also shows `[10, 20, 30]`.
4. `backup = scores.copy()` creates a **new** list and rebinds `backup` to it.
5. When the last reference to an object disappears, CPython frees it; cycles are freed by the cyclic collector.

## Visual Explanation

This diagram shows how **How are variables stored in memory?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

A pipeline function receives `rows` and calls `rows.sort()`. The caller's list is now sorted too, because both names referred to the same list. If the caller needs the original order, the function should use `sorted(rows)`, which returns a new list.

## Comparisons

| Operation | What happens in memory |
|---|---|
| `b = a` | New name, same object (shared reference) |
| `b = a.copy()` | New outer list; inner objects still shared (shallow copy) |
| `b = copy.deepcopy(a)` | New list and new copies of nested objects |
| `a.append(x)` | Same object changed in place |
| `a = a + [x]` | New list created, then `a` rebound to it |

## Practical Implementation

```python
scores = [10, 20]
backup = scores
print(scores is backup)
backup.append(30)
print(scores)
backup = scores.copy()
print(scores is backup)
backup.append(40)
print(scores, backup)
```

## Expected Output

```text
True
[10, 20, 30]
False
[10, 20, 30] [10, 20, 30, 40]
```

This output was produced by running the code above with Python 3.

## Common Mistakes

- Expecting `b = a` to copy a list.
- Assuming `del name` deletes the object. It only removes the name; the object is freed when nothing else refers to it.
- Treating `id()` as a stable memory address. It is unique only among objects that exist at the same time.

## Troubleshooting

If memory keeps growing in a long-running script, look for objects that are still referenced: global lists, caches, or dictionaries that keep growing. The standard `tracemalloc` module shows which lines allocate the most memory.

## Interview Questions

### Q: How are variables stored in memory in Python?
> level: Basic | type: Internal working | exp: Fresher

Values are objects on the heap. Variables are names in a namespace that reference those objects. Several names can reference the same object.

### Q: What is reference counting?
> level: Intermediate | type: Internal working | exp: 1–2 years

CPython keeps a count of references to each object. The count goes up when a reference is created and down when one is removed. At zero the object is freed immediately.

### Q: Why does Python need a garbage collector if it has reference counting?
> level: Advanced | type: Internal working | exp: 3–4 years

Objects in a reference cycle, for example two objects pointing to each other, keep each other's count above zero even when the program can no longer reach them. The cyclic garbage collector detects such unreachable groups and frees them.

## Practice

1. Predict the output of `a = [[1]]; b = a.copy(); b[0].append(2); print(a)` and explain it.
2. Rewrite it with `copy.deepcopy` and compare.
3. Draw the names-and-objects diagram for your example.

## Guided Textbook Review

**Definition to remember:** Python does not store values inside variables. Each value is an **object** in memory with an identity, a type and a value, and a variable is a **reference** from a name to that object. In CPython, objects are allocated on a private heap and freed through **reference counting** plus a **cyclic garbage collector**.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define How are variables stored in memory? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Variables & Data Types. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Variables & Data Types](/images/courses/c02/concept-02.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- Values are objects; variables are references to them.
- Shared references mean in-place changes are visible through every name.
- CPython frees memory with reference counting plus a cyclic garbage collector.
