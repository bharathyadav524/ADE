---
id: c02-t153
title: "What are instance and class variables?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [python, what-are-instance-and-class-variables, object-oriented-programming]
objectives:
  - Explain "What are instance and class variables?" in simple English.
  - Identify the role of this concept in a working Python program.
prerequisites: [c02-t152]
related: [c02-t154]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial course-wide draft, awaiting detailed editorial and visual review.
---

## Interview Question

**What are instance and class variables?**

## Technical Definition

**instance and class variables** are related Python constructs or behaviors used when representing a ticket as an object. The important distinction is what each construct accepts, how it executes, and which result it produces.

## Simple Explanation

This matters in Python applications when representing a ticket as an object. It affects correctness, readability, performance or reliability depending on the operation. Think of the everyday scenario of representing a ticket as an object. Focus on what the input looks like, which Python feature handles it, and how the result changes.

## Why It Matters

This matters in Python applications when representing a ticket as an object. It affects correctness, readability, performance or reliability depending on the operation.

## How It Works Internally

1. **Identify the input:** In the scenario, representing a ticket as an object.
2. **Follow the mechanism:** Objects combine state and behavior under a class interface. A useful mental model is: class → instance → attributes and methods. For an implementation-specific answer, inspect the behavior of the Python runtime and the data types involved.
3. **Observe the output:** The program produces a value, change in state, or effect depending on the operation.
4. **Check the rule:** Objects combine state and behavior under a class interface.



## Visual Explanation

This diagram shows how **What are instance and class variables?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

A developer is representing a ticket as an object. The program must follow Python's actual rules for this operation. This matters in Python applications when representing a ticket as an object. It affects correctness, readability, performance or reliability depending on the operation. Objects combine state and behavior under a class interface. A useful mental model is: class → instance → attributes and methods. For an implementation-specific answer, inspect the behavior of the Python runtime and the data types involved.

## Comparisons

**Important boundary:** Objects combine state and behavior under a class interface. Do not assume the behavior is identical across Python implementations, data types or workloads.

## Practical Implementation

**Related module example (illustration, not a complete implementation of this individual topic):**

```python
class Ticket:
    def __init__(self, title):
        self.title = title
t = Ticket("Printer")
print(t.title)
```

## Expected Output

```text
Printer
```

This is a verified module-level example. A topic-specific implementation and explanation are still needed before this lesson is published.


## Common Mistakes

A frequent mistake is assuming that the surface syntax fully explains runtime behavior. Objects combine state and behavior under a class interface. Always check the actual type, value, input constraints and exception behavior rather than memorizing a label.

## Troubleshooting

If the example behaves unexpectedly, reproduce the input, inspect the type and value, read the exception traceback if one appears, and isolate the smallest expression that fails. For performance questions, measure first and compare alternatives on representative inputs.

## Interview Questions

### Q: What are instance and class variables?
> level: Basic | type: Definition | exp: Fresher

**instance and class variables** are related Python constructs or behaviors used when representing a ticket as an object. The important distinction is what each construct accepts, how it executes, and which result it produces.

### Q: Explain the internal mechanism behind what are instance and class variables.
> level: Intermediate | type: Internal working | exp: 1–2 years

Objects combine state and behavior under a class interface. A useful mental model is: class → instance → attributes and methods. For an implementation-specific answer, inspect the behavior of the Python runtime and the data types involved.

### Q: When would you use this in a real Python application?
> level: Advanced | type: Scenario-based | exp: 3–4 years

When representing a ticket as an object, the choice matters because objects combine state and behavior under a class interface. Validate assumptions with a focused test and consider edge cases.

## Practice

1. Read the example and predict its output before running it.
2. Change one input value or data type. Explain the result.
3. Describe one error case and how you would detect it.

## Guided Textbook Review

**Definition to remember:** **instance and class variables** are related Python constructs or behaviors used when representing a ticket as an object. The important distinction is what each construct accepts, how it executes, and which result it produces.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What are instance and class variables? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Object-Oriented Programming. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Object-Oriented Programming](/images/courses/c02/concept-05.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- **instance and class variables** are related Python constructs or behaviors used when representing a ticket as an object. The important distinction is what each construct accepts, how it executes, and which result it produces.
- Objects combine state and behavior under a class interface.
