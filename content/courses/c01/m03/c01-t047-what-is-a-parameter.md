---
id: c01-t047
title: What is a Parameter?
status: review
sample: false
difficulty: Beginner
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- programming-fundamentals
- what-is-a-parameter
objectives:
- Define what is a parameter in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t046
related:
- c01-t048
glossary:
- term: What is a Parameter
  definition: A parameter is a name in a function definition that receives input.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is a Parameter?**

## Technical Definition

A parameter is a name in a function definition that receives input.

## Detailed Explanation

A call binds supplied arguments to parameter names according to language rules.

**Important distinction:** Parameters belong to the function definition; arguments belong to the call.

## Simple Explanation

Think about this example: In def add(a,b), a and b are parameters. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

In def add(a,b), a and b are parameters. Understanding the mechanism helps explain why the system behaves this way: A call binds supplied arguments to parameter names according to language rules.

## How It Works Internally

1. **Identify the system or input.** In def add(a,b), a and b are parameters.
2. **Understand the mechanism.** A call binds supplied arguments to parameter names according to language rules.
3. **Check the result and limitations.** Parameters belong to the function definition; arguments belong to the call.

## Visual Explanation

Concept map for **What is a Parameter?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Programming Fundamentals"] --> T(["What is a Parameter?"])
  T --> D["What it is<br/>A parameter is a name in a<br/>function definition that receives<br/>input."]
  T --> W["Why it matters<br/>In def add(a,b), a and b are<br/>parameters."]
  D --> E["Real example<br/>In def add(a,b), a and b are<br/>parameters."]
  D --> M["Watch out<br/>Parameters belong to the function<br/>definition, arguments belong to<br/>the call."]
```

## Real-World Example

In def add(a,b), a and b are parameters.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is a Parameter** | A parameter is a name in a function definition that receives input. |
| **Important limitation or related concept** | Parameters belong to the function definition; arguments belong to the call. |

## Common Mistakes

- Parameters belong to the function definition; arguments belong to the call.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is a Parameter?
> level: Basic | type: Definition | exp: Fresher

A parameter is a name in a function definition that receives input.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

A call binds supplied arguments to parameter names according to language rules.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Parameters belong to the function definition; arguments belong to the call. For example, In def add(a,b), a and b are parameters.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: A call binds supplied arguments to parameter names according to language rules.
3. Describe why this example is useful: In def add(a,b), a and b are parameters.

## Summary

- A parameter is a name in a function definition that receives input.
- Parameters belong to the function definition; arguments belong to the call.
