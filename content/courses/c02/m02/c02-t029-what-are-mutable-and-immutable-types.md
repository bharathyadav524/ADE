---
id: c02-t029
title: "What are mutable and immutable types?"
status: published
sample: false
difficulty: Intermediate
version: 1.0.0
updated: 2026-12-09
tags: [python, variables-data-types, what-are-mutable-and-immutable-types]
objectives:
  - Give a short, accurate interview definition.
  - Explain how it works internally, with a diagram.
  - Apply it correctly in code and avoid common mistakes.
prerequisites: [c02-t028]
related: [c02-t030]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Rewritten with a textbook definition, topic-specific visual, verified code output and interview Q&A.
---

## Interview Question

**What are mutable and immutable types?**

## Technical Definition

A **mutable** object can be changed **in place** after creation, while keeping the same identity; examples are `list`, `dict`, `set` and `bytearray`. An **immutable** object cannot be changed after creation; any "change" produces a new object. Examples are `int`, `float`, `bool`, `str`, `tuple`, `frozenset` and `bytes`.

## Detailed Explanation

| Category | Types | Can change in place? | Hashable (usable as dict key)? |
|---|---|---|---|
| Immutable | `int`, `float`, `complex`, `bool`, `str`, `bytes`, `tuple`, `frozenset`, `None` | No | Yes (tuple only if its items are hashable) |
| Mutable | `list`, `dict`, `set`, `bytearray`, most user-defined objects | Yes | No (by default for built-ins) |

Why it matters internally:

- **Hashing:** dictionary keys and set members must have a hash that never changes. Only immutable objects guarantee this.
- **Sharing:** immutable objects are safe to share between many references; mutable objects can be changed by any reference.
- **Tuple subtlety:** a tuple is immutable in the sense that its **slots** always reference the same objects. If a slot references a list, that list can still change.

## Simple Explanation

A mutable object is like a whiteboard: you can erase and write on the same board. An immutable object is like a printed page: to change it you must print a new page.

## Why It Matters

This is one of the most common interview topics. It explains shared-reference bugs, why lists cannot be dictionary keys, and how to design safe functions.

## How It Works Internally

1. `nums.append(3)` changes the existing list; `id(nums)` stays the same.
2. `text.upper()` cannot change `text`; it returns a new string object.
3. `text[0] = "H"` raises `TypeError` because `str` does not support item assignment.
4. `t[0].append(9)` works because it mutates the list inside the tuple, not the tuple's slot.

## Visual Explanation

This diagram shows how **What are mutable and immutable types?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

A cache uses dictionary keys built from `(city, date)` tuples because tuples are hashable. Trying to use `[city, date]` (a list) as a key raises `TypeError: unhashable type: 'list'`.

## Comparisons

| Operation | On `list` (mutable) | On `str` / `tuple` (immutable) |
|---|---|---|
| `x += y` | Extends the same object | Creates a new object and rebinds `x` |
| Item assignment | Allowed | `TypeError` |
| Dict key / set member | Not allowed | Allowed |

## Practical Implementation

```python
nums = [1, 2]
before = id(nums)
nums.append(3)
print(nums, id(nums) == before)
text = "hi"
upper = text.upper()
print(text, upper)
try:
    text[0] = "H"
except TypeError as error:
    print("TypeError:", error)
t = ([1], 2)
t[0].append(9)
print(t)
```

## Expected Output

```text
[1, 2, 3] True
hi HI
TypeError: 'str' object does not support item assignment
([1, 9], 2)
```

This output was produced by running the code above with Python 3.

## Common Mistakes

- Believing a tuple's contents can never change.
- Using a list as a dictionary key.
- Expecting `text.replace(...)` to modify `text` without reassigning.

## Troubleshooting

`TypeError: unhashable type: 'list'` means a list (or dict/set) is used as a dict key or set member. Convert it to a tuple (`tuple(items)`) or a `frozenset`, provided its contents are also hashable.

## Interview Questions

### Q: What is the difference between mutable and immutable types?
> level: Basic | type: Comparison | exp: Fresher

Mutable objects can be changed in place (list, dict, set); immutable objects cannot, and changes create new objects (int, str, tuple).

### Q: Why can't a list be a dictionary key?
> level: Intermediate | type: Internal working | exp: 1–2 years

Dictionary keys need a hash that never changes. A list can change, so its hash would be unreliable; Python therefore makes lists unhashable.

### Q: Is a tuple containing a list immutable?
> level: Advanced | type: Conceptual | exp: 3–4 years

The tuple's slots cannot be reassigned, but the list inside can be mutated. Such a tuple is also unhashable because one item is unhashable.

## Practice

1. Show that `x += [1]` keeps the same `id` for a list but `x += (1,)` changes it for a tuple.
2. Use a tuple as a dictionary key.
3. Explain the output of `hash(([1], 2))`.

## Summary

- Mutable: list, dict, set, bytearray. Immutable: numbers, str, tuple, frozenset, bytes.
- Only hashable (typically immutable) objects can be dict keys.
- Immutability protects shared references; mutability needs care.
