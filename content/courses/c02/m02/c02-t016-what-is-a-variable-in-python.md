---
id: c02-t016
title: "What is a variable in Python?"
status: published
sample: false
difficulty: Beginner
version: 1.0.0
updated: 2026-12-09
tags: [python, variables-data-types, what-is-a-variable-in-python]
objectives:
  - Give a short, accurate interview definition.
  - Explain how it works internally, with a diagram.
  - Apply it correctly in code and avoid common mistakes.
prerequisites: [c02-t015]
related: [c02-t017]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Rewritten with a textbook definition, topic-specific visual, verified code output and interview Q&A.
---

## Interview Question

**What is a variable in Python?**

## Technical Definition

A variable in Python is a **name that refers to an object**. The assignment statement `=` binds the name to an object in the current namespace. Python variables are not declared and have no fixed type; the **object** they refer to has the type.

## Detailed Explanation

Python stores names in **namespaces**. A namespace is a mapping from names to objects. Each module has a global namespace, and each function call creates its own local namespace.

- **Creation:** A name comes into existence the first time it is assigned. Python has no separate declaration step.
- **Lookup:** When code uses a name, Python looks it up in the namespaces. If the name is not bound, Python raises `NameError`.
- **Rebinding:** Assigning again points the same name to a different object. The old object is not changed.
- **Naming rules:** A name may contain letters, digits and underscores, must not start with a digit, is case-sensitive (`total` and `Total` are different), and must not be a keyword such as `class`.

## Simple Explanation

Think of a variable as a **name tag**. `city = "Hyderabad"` puts the tag `city` on a text object. When you later write `city`, Python follows the tag to the object. You can move the tag to a different object at any time.

## Why It Matters

Every Python program stores and reuses values through variables. Understanding that variables are names, not boxes, prevents common bugs with shared lists, function arguments and scope errors.

## How It Works Internally

1. Python evaluates the right-hand side, for example `"Hyderabad"`, and gets an object.
2. Python stores the pair `city → object` in the current namespace.
3. When `city` is used, Python looks up the name and returns the object it refers to.
4. `count = count + 1` first evaluates `count + 1` to a new object, then rebinds `count` to it.

## Visual Explanation

This diagram shows how **What is a variable in Python?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

In a ticket script, `open_tickets = 12` stores a count. After a new ticket arrives, `open_tickets = open_tickets + 1` rebinds the name to `13`. A report later reads `open_tickets` to show the latest value.

## Comparisons

| Idea | Python | Statically typed languages such as Java |
|---|---|---|
| Declaration | Not needed; assignment creates the name | Usually required, for example `int count;` |
| Type belongs to | The object | The variable |
| Rebinding to another type | Allowed | Usually a compile error |

## Syntax and Practical Example

```python
name = "Asha"
score = 90
print(name, score)
```

## Verified Output

```text
Asha 90
```

## Common Mistakes

- Thinking a variable is a fixed box with a type. The type belongs to the object.
- Using a name before assigning it, which raises `NameError`.
- Assigning to a global name inside a function without `global`, which makes it local and can raise `UnboundLocalError`.

## Troubleshooting

**`NameError: name 'total' is not defined`** means the name was never bound in any visible namespace. Check spelling and capitalisation, check that the assignment actually ran (for example, it may be inside an `if` that was false), and check that you are not using a local variable outside its function.

## Interview Questions

### Q: What is a variable in Python?
> level: Basic | type: Definition | exp: Fresher

A variable is a name bound to an object in a namespace. Assignment creates or rebinds the name. The object, not the name, has a type.

### Q: Does Python have variable declaration?
> level: Basic | type: Conceptual | exp: Fresher

No. A name is created when it is first assigned. A type hint such as `count: int` documents intent but does not create a value by itself.

### Q: Why does this raise UnboundLocalError: `x = 1` then `def f(): print(x); x = 2`?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

Because `x` is assigned inside `f`, Python treats `x` as local for the whole function. The `print(x)` runs before the local `x` is bound. Use a different name, pass `x` as a parameter, or declare `global x` if you really need to change the global.

## Practice

1. Write three variables for a student's name, age and city, then print them.
2. Rebind `age` to `age + 1`. Explain why the old object is not modified.
3. Predict and test what happens when you print a variable before assigning it.

## Guided Textbook Review

**Definition to remember:** A variable in Python is a **name that refers to an object**. The assignment statement `=` binds the name to an object in the current namespace. Python variables are not declared and have no fixed type; the **object** they refer to has the type.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is a variable in Python? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Variables & Data Types. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Variables & Data Types](/images/courses/c02/concept-02.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- A variable is a name that refers to an object.
- Assignment binds or rebinds names; there is no declaration.
- Types belong to objects, and names live in namespaces.
