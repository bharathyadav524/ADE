---
id: c02-t100
title: "What is a function?"
status: published
sample: false
difficulty: Intermediate
version: 1.0.0
updated: 2026-12-09
tags: [python, what-is-a-function, functions]
objectives:
  - Explain "What is a function?" in simple English.
  - Identify the role of this concept in a working Python program.
prerequisites: [c02-t099]
related: [c02-t101]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Reviewed demonstration lesson with a tested code example.
---

## Interview Question

**What is a function?**

## Technical Definition

A function is a reusable callable block that accepts arguments, executes code and optionally returns a value. Parameters are names in the definition; arguments are supplied when calling it.

## Simple Explanation

Use functions to separate validation, transformation and output logic. Think of the everyday scenario of validating a ticket before saving it. Focus on what the input looks like, which Python feature handles it, and how the result changes.

## Why It Matters

Use functions to separate validation, transformation and output logic.

## How It Works Internally

1. **Identify the input:** In the scenario, validating a ticket before saving it.
2. **Follow the mechanism:** Parameters are names in the function definition; arguments are values supplied at a call.
3. **Observe the output:** The program produces a value, change in state, or effect depending on the operation.
4. **Check the rule:** Functions isolate reusable behavior and define a clear input/output contract.

## Visual Explanation

This diagram shows how **What is a function?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  CALL["total = add(2, 3)"] -->|"arguments 2, 3"| F["def add(a, b):<br/>parameters a, b"]
  F --> BODY["result = a + b"]
  BODY -->|"return 5"| CALL
```

## Real-World Example

A developer is validating a ticket before saving it. The program must follow Python's actual rules for this operation. Use functions to separate validation, transformation and output logic. Parameters are names in the function definition; arguments are values supplied at a call.

## Comparisons

**Important boundary:** Functions isolate reusable behavior and define a clear input/output contract. Do not assume the behavior is identical across Python implementations, data types or workloads.

## Syntax and Practical Example

```python
def total(price, qty):
    return price * qty
print(total(50, 3))
```

## Verified Output

```text
150
```

## Common Mistakes

A frequent mistake is assuming that the surface syntax fully explains runtime behavior. Functions isolate reusable behavior and define a clear input/output contract. Always check the actual type, value, input constraints and exception behavior rather than memorizing a label.

## Troubleshooting

If the example behaves unexpectedly, reproduce the input, inspect the type and value, read the exception traceback if one appears, and isolate the smallest expression that fails. For performance questions, measure first and compare alternatives on representative inputs.

## Interview Questions

### Q: What is a function?
> level: Basic | type: Definition | exp: Fresher

A function is a reusable callable block that accepts arguments, executes statements and optionally returns a value.

### Q: Explain the internal mechanism behind what is a function.
> level: Intermediate | type: Internal working | exp: 1–2 years

Parameters are names in the function definition; arguments are values supplied at a call.

### Q: When would you use this in a real Python application?
> level: Advanced | type: Scenario-based | exp: 3–4 years

When validating a ticket before saving it, the choice matters because functions isolate reusable behavior and define a clear input/output contract. Validate assumptions with a focused test and consider edge cases.

## Practice

1. Read the example and predict its output before running it.
2. Change one input value or data type. Explain the result.
3. Describe one error case and how you would detect it.

## Guided Textbook Review

**Definition to remember:** A function is a reusable callable block that accepts arguments, executes code and optionally returns a value. Parameters are names in the definition; arguments are supplied when calling it.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is a function? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Functions. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Functions](/images/courses/c02/concept-01.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- A function is a reusable callable block that accepts arguments, executes statements and optionally returns a value.
- Functions isolate reusable behavior and define a clear input/output contract.
