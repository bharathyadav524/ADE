---
id: c01-t048
title: What is an Argument?
status: review
sample: false
difficulty: Beginner
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- programming-fundamentals
- what-is-an-argument
objectives:
- Define what is an argument in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t047
related:
- c01-t049
glossary:
- term: What is an Argument
  definition: An argument is a value or expression supplied when calling a function.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is an Argument?**

## Technical Definition

An argument is a value or expression supplied when calling a function.

## Detailed Explanation

The runtime evaluates arguments and binds them to the function parameters.

**Important distinction:** Arguments may be positional or keyword-based.

## Simple Explanation

Think about this example: add(2,3) passes 2 and 3 as arguments. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

add(2,3) passes 2 and 3 as arguments. Understanding the mechanism helps explain why the system behaves this way: The runtime evaluates arguments and binds them to the function parameters.

## How It Works Internally

1. **Identify the system or input.** add(2,3) passes 2 and 3 as arguments.
2. **Understand the mechanism.** The runtime evaluates arguments and binds them to the function parameters.
3. **Check the result and limitations.** Arguments may be positional or keyword-based.

## Visual Explanation

Concept map for **What is an Argument?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Programming Fundamentals"] --> T(["What is an Argument?"])
  T --> D["What it is<br/>An argument is a value or<br/>expression supplied when calling a<br/>function."]
  T --> W["Why it matters<br/>add(2,3) passes 2 and 3 as<br/>arguments."]
  D --> E["Real example<br/>add(2,3) passes 2 and 3 as<br/>arguments."]
  D --> M["Watch out<br/>Arguments may be positional or<br/>keyword-based."]
```

## Real-World Example

add(2,3) passes 2 and 3 as arguments.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is an Argument** | An argument is a value or expression supplied when calling a function. |
| **Important limitation or related concept** | Arguments may be positional or keyword-based. |

## Common Mistakes

- Arguments may be positional or keyword-based.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is an Argument?
> level: Basic | type: Definition | exp: Fresher

An argument is a value or expression supplied when calling a function.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

The runtime evaluates arguments and binds them to the function parameters.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Arguments may be positional or keyword-based. For example, add(2,3) passes 2 and 3 as arguments.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: The runtime evaluates arguments and binds them to the function parameters.
3. Describe why this example is useful: add(2,3) passes 2 and 3 as arguments.

## Summary

- An argument is a value or expression supplied when calling a function.
- Arguments may be positional or keyword-based.
