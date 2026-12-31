---
id: c02-t193
title: "What are async and await?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [python, what-are-async-and-await, concurrency-parallelism]
objectives:
  - Explain "What are async and await?" in simple English.
  - Identify the role of this concept in a working Python program.
prerequisites: [c02-t192]
related: [c02-t194]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial course-wide draft, awaiting detailed editorial and visual review.
---

## Interview Question

**What are async and await?**

## Technical Definition

**async and await** are related Python constructs or behaviors used when handling many independent network requests. The important distinction is what each construct accepts, how it executes, and which result it produces.

## Simple Explanation

This matters in Python applications when handling many independent network requests. It affects correctness, readability, performance or reliability depending on the operation. Think of the everyday scenario of handling many independent network requests. Focus on what the input looks like, which Python feature handles it, and how the result changes.

## Why It Matters

This matters in Python applications when handling many independent network requests. It affects correctness, readability, performance or reliability depending on the operation.

## How It Works Internally

1. **Identify the input:** In the scenario, handling many independent network requests.
2. **Follow the mechanism:** Concurrency overlaps waiting; parallelism executes work simultaneously. A useful mental model is: tasks → scheduling → I/O wait → completion. For an implementation-specific answer, inspect the behavior of the Python runtime and the data types involved.
3. **Observe the output:** The program produces a value, change in state, or effect depending on the operation.
4. **Check the rule:** Concurrency overlaps waiting; parallelism executes work simultaneously.



## Visual Explanation

Concept map for **What are async and await?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Python Programming: Beginner to Advanced<br/>module: Concurrency & Parallelism"] --> T(["What are async and await?"])
  T --> D["What it is<br/>async and await are related Python<br/>constructs or behaviors used when<br/>handling many independent network<br/>requests."]
  T --> W["Why it matters<br/>This matters in Python<br/>applications when handling many<br/>independent network requests."]
  D --> E["Real example<br/>A developer is handling many<br/>independent network requests."]
  D --> M["Watch out<br/>A frequent mistake is assuming<br/>that the surface syntax fully<br/>explains runtime behavior."]
```

## Real-World Example

A developer is handling many independent network requests. The program must follow Python's actual rules for this operation. This matters in Python applications when handling many independent network requests. It affects correctness, readability, performance or reliability depending on the operation. Concurrency overlaps waiting; parallelism executes work simultaneously. A useful mental model is: tasks → scheduling → I/O wait → completion. For an implementation-specific answer, inspect the behavior of the Python runtime and the data types involved.

## Comparisons

**Important boundary:** Concurrency overlaps waiting; parallelism executes work simultaneously. Do not assume the behavior is identical across Python implementations, data types or workloads.

## Practical Implementation

**Related module example (illustration, not a complete implementation of this individual topic):**

```python
import asyncio
async def task():
    await asyncio.sleep(0)
    return "done"
print(asyncio.run(task()))
```

## Expected Output

```text
done
```

This is a verified module-level example. A topic-specific implementation and explanation are still needed before this lesson is published.


## Common Mistakes

A frequent mistake is assuming that the surface syntax fully explains runtime behavior. Concurrency overlaps waiting; parallelism executes work simultaneously. Always check the actual type, value, input constraints and exception behavior rather than memorizing a label.

## Troubleshooting

If the example behaves unexpectedly, reproduce the input, inspect the type and value, read the exception traceback if one appears, and isolate the smallest expression that fails. For performance questions, measure first and compare alternatives on representative inputs.

## Interview Questions

### Q: What are async and await?
> level: Basic | type: Definition | exp: Fresher

**async and await** are related Python constructs or behaviors used when handling many independent network requests. The important distinction is what each construct accepts, how it executes, and which result it produces.

### Q: Explain the internal mechanism behind what are async and await.
> level: Intermediate | type: Internal working | exp: 1–2 years

Concurrency overlaps waiting; parallelism executes work simultaneously. A useful mental model is: tasks → scheduling → I/O wait → completion. For an implementation-specific answer, inspect the behavior of the Python runtime and the data types involved.

### Q: When would you use this in a real Python application?
> level: Advanced | type: Scenario-based | exp: 3–4 years

When handling many independent network requests, the choice matters because concurrency overlaps waiting; parallelism executes work simultaneously. Validate assumptions with a focused test and consider edge cases.

## Practice

1. Read the example and predict its output before running it.
2. Change one input value or data type. Explain the result.
3. Describe one error case and how you would detect it.

## Guided Textbook Review

**Definition to remember:** **async and await** are related Python constructs or behaviors used when handling many independent network requests. The important distinction is what each construct accepts, how it executes, and which result it produces.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What are async and await? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Concurrency & Parallelism. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Concurrency & Parallelism](/images/courses/c02/concept-08.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- **async and await** are related Python constructs or behaviors used when handling many independent network requests. The important distinction is what each construct accepts, how it executes, and which result it produces.
- Concurrency overlaps waiting; parallelism executes work simultaneously.
