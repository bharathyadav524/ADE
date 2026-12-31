---
id: c02-t149
title: "What is a class?"
status: published
sample: false
difficulty: Advanced
version: 1.0.0
updated: 2026-12-09
tags: [python, what-is-a-class, object-oriented-programming]
objectives:
  - Explain "What is a class?" in simple English.
  - Identify the role of this concept in a working Python program.
prerequisites: [c02-t148]
related: [c02-t150]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Reviewed demonstration lesson with a tested code example.
---

## Interview Question

**What is a class?**

## Technical Definition

A class is a blueprint for constructing objects with shared methods and class attributes.

## Simple Explanation

Define a Ticket class with fields and methods for ticket behavior. Think of the everyday scenario of representing a ticket as an object. Focus on what the input looks like, which Python feature handles it, and how the result changes.

## Why It Matters

Define a Ticket class with fields and methods for ticket behavior.

## How It Works Internally

1. **Identify the input:** In the scenario, representing a ticket as an object.
2. **Follow the mechanism:** A class is an object too; instances are separate objects created from it.
3. **Observe the output:** The program produces a value, change in state, or effect depending on the operation.
4. **Check the rule:** Objects combine state and behavior under a class interface.

## Visual Explanation

This diagram shows how **What is a class?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
classDiagram
  class Account {
    +str owner
    -float _balance
    +deposit(amount)
    +withdraw(amount)
  }
  class SavingsAccount {
    +float rate
    +add_interest()
  }
  Account <|-- SavingsAccount : inherits
```

## Real-World Example

A developer is representing a ticket as an object. The program must follow Python's actual rules for this operation. Define a Ticket class with fields and methods for ticket behavior. A class is an object too; instances are separate objects created from it.

## Comparisons

**Important boundary:** Objects combine state and behavior under a class interface. Do not assume the behavior is identical across Python implementations, data types or workloads.

## Syntax and Practical Example

```python
class Ticket:
    def __init__(self, title):
        self.title = title
print(Ticket("Printer").title)
```

## Verified Output

```text
Printer
```

## Common Mistakes

A frequent mistake is assuming that the surface syntax fully explains runtime behavior. Objects combine state and behavior under a class interface. Always check the actual type, value, input constraints and exception behavior rather than memorizing a label.

## Troubleshooting

If the example behaves unexpectedly, reproduce the input, inspect the type and value, read the exception traceback if one appears, and isolate the smallest expression that fails. For performance questions, measure first and compare alternatives on representative inputs.

## Interview Questions

### Q: What is a class?
> level: Basic | type: Definition | exp: Fresher

A class is a blueprint for constructing objects with shared methods and class attributes.

### Q: Explain the internal mechanism behind what is a class.
> level: Intermediate | type: Internal working | exp: 1–2 years

A class is an object too; instances are separate objects created from it.

### Q: When would you use this in a real Python application?
> level: Advanced | type: Scenario-based | exp: 3–4 years

When representing a ticket as an object, the choice matters because objects combine state and behavior under a class interface. Validate assumptions with a focused test and consider edge cases.

## Practice

1. Read the example and predict its output before running it.
2. Change one input value or data type. Explain the result.
3. Describe one error case and how you would detect it.

## Guided Textbook Review

**Definition to remember:** A class is a blueprint for constructing objects with shared methods and class attributes.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is a class? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Object-Oriented Programming. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Object-Oriented Programming](/images/courses/c02/concept-05.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- A class is a blueprint for constructing objects with shared methods and class attributes.
- Objects combine state and behavior under a class interface.
