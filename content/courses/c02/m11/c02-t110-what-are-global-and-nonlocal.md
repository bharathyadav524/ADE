---
id: c02-t110
title: "What are global and nonlocal?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [python, what-are-global-and-nonlocal, functions]
objectives:
  - Explain "What are global and nonlocal?" in simple English.
  - Identify the role of this concept in a working Python program.
prerequisites: [c02-t109]
related: [c02-t111]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial course-wide draft, awaiting detailed editorial and visual review.
---

## Interview Question

**What are global and nonlocal?**

## Technical Definition

**global and nonlocal** are related Python constructs or behaviors used when validating a ticket before saving it. The important distinction is what each construct accepts, how it executes, and which result it produces.

## Simple Explanation

This matters in Python applications when validating a ticket before saving it. It affects correctness, readability, performance or reliability depending on the operation. Think of the everyday scenario of validating a ticket before saving it. Focus on what the input looks like, which Python feature handles it, and how the result changes.

## Why It Matters

This matters in Python applications when validating a ticket before saving it. It affects correctness, readability, performance or reliability depending on the operation.

## How It Works Internally

1. **Identify the input:** In the scenario, validating a ticket before saving it.
2. **Follow the mechanism:** Functions isolate reusable behavior and define a clear input/output contract. A useful mental model is: arguments → function body → return value. For an implementation-specific answer, inspect the behavior of the Python runtime and the data types involved.
3. **Observe the output:** The program produces a value, change in state, or effect depending on the operation.
4. **Check the rule:** Functions isolate reusable behavior and define a clear input/output contract.



## Visual Explanation

Concept map for **What are global and nonlocal?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Python Programming: Beginner to Advanced<br/>module: Functions"] --> T(["What are global and<br/>nonlocal?"])
  T --> D["What it is<br/>global and nonlocal are related<br/>Python constructs or behaviors<br/>used when validating a ticket<br/>before saving it."]
  T --> W["Why it matters<br/>This matters in Python<br/>applications when validating a<br/>ticket before saving it."]
  D --> E["Real example<br/>A developer is validating a ticket<br/>before saving it."]
  D --> M["Watch out<br/>A frequent mistake is assuming<br/>that the surface syntax fully<br/>explains runtime behavior."]
```

## Real-World Example

A developer is validating a ticket before saving it. The program must follow Python's actual rules for this operation. This matters in Python applications when validating a ticket before saving it. It affects correctness, readability, performance or reliability depending on the operation. Functions isolate reusable behavior and define a clear input/output contract. A useful mental model is: arguments → function body → return value. For an implementation-specific answer, inspect the behavior of the Python runtime and the data types involved.

## Comparisons

**Important boundary:** Functions isolate reusable behavior and define a clear input/output contract. Do not assume the behavior is identical across Python implementations, data types or workloads.

## Practical Implementation

**Related module example (illustration, not a complete implementation of this individual topic):**

```python
def total(price, quantity):
    return price * quantity
print(total(125, 3))
```

## Expected Output

```text
375
```

This is a verified module-level example. A topic-specific implementation and explanation are still needed before this lesson is published.


## Common Mistakes

A frequent mistake is assuming that the surface syntax fully explains runtime behavior. Functions isolate reusable behavior and define a clear input/output contract. Always check the actual type, value, input constraints and exception behavior rather than memorizing a label.

## Troubleshooting

If the example behaves unexpectedly, reproduce the input, inspect the type and value, read the exception traceback if one appears, and isolate the smallest expression that fails. For performance questions, measure first and compare alternatives on representative inputs.

## Interview Questions

### Q: What are global and nonlocal?
> level: Basic | type: Definition | exp: Fresher

**global and nonlocal** are related Python constructs or behaviors used when validating a ticket before saving it. The important distinction is what each construct accepts, how it executes, and which result it produces.

### Q: Explain the internal mechanism behind what are global and nonlocal.
> level: Intermediate | type: Internal working | exp: 1–2 years

Functions isolate reusable behavior and define a clear input/output contract. A useful mental model is: arguments → function body → return value. For an implementation-specific answer, inspect the behavior of the Python runtime and the data types involved.

### Q: When would you use this in a real Python application?
> level: Advanced | type: Scenario-based | exp: 3–4 years

When validating a ticket before saving it, the choice matters because functions isolate reusable behavior and define a clear input/output contract. Validate assumptions with a focused test and consider edge cases.

## Practice

1. Read the example and predict its output before running it.
2. Change one input value or data type. Explain the result.
3. Describe one error case and how you would detect it.

## Guided Textbook Review

**Definition to remember:** **global and nonlocal** are related Python constructs or behaviors used when validating a ticket before saving it. The important distinction is what each construct accepts, how it executes, and which result it produces.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What are global and nonlocal? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Functions. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Functions](/images/courses/c02/concept-01.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- **global and nonlocal** are related Python constructs or behaviors used when validating a ticket before saving it. The important distinction is what each construct accepts, how it executes, and which result it produces.
- Functions isolate reusable behavior and define a clear input/output contract.
