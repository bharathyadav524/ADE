---
id: c01-t042
title: What is an Expression?
status: review
sample: false
difficulty: Beginner
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- programming-fundamentals
- what-is-an-expression
objectives:
- Define what is an expression in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t041
related:
- c01-t043
glossary:
- term: What is an Expression
  definition: An expression combines values, variables and operations to produce a value.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is an Expression?**

## Technical Definition

An expression combines values, variables and operations to produce a value.

## Detailed Explanation

Subexpressions are evaluated according to precedence and language rules.

**Important distinction:** An expression yields a value; a statement performs a complete action.

## Simple Explanation

Think about this example: quantity * price + tax is an expression. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

quantity * price + tax is an expression. Understanding the mechanism helps explain why the system behaves this way: Subexpressions are evaluated according to precedence and language rules.

## How It Works Internally

1. **Identify the system or input.** quantity * price + tax is an expression.
2. **Understand the mechanism.** Subexpressions are evaluated according to precedence and language rules.
3. **Check the result and limitations.** An expression yields a value; a statement performs a complete action.

## Visual Explanation

Concept map for **What is an Expression?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Programming Fundamentals"] --> T(["What is an Expression?"])
  T --> D["What it is<br/>An expression combines values,<br/>variables and operations to<br/>produce a value."]
  T --> W["Why it matters<br/>quantity * price + tax is an<br/>expression."]
  D --> E["Real example<br/>quantity * price + tax is an<br/>expression."]
  D --> M["Watch out<br/>An expression yields a value, a<br/>statement performs a complete<br/>action."]
```

## Real-World Example

quantity * price + tax is an expression.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is an Expression** | An expression combines values, variables and operations to produce a value. |
| **Important limitation or related concept** | An expression yields a value; a statement performs a complete action. |

## Common Mistakes

- An expression yields a value; a statement performs a complete action.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is an Expression?
> level: Basic | type: Definition | exp: Fresher

An expression combines values, variables and operations to produce a value.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

Subexpressions are evaluated according to precedence and language rules.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

An expression yields a value; a statement performs a complete action. For example, quantity * price + tax is an expression.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: Subexpressions are evaluated according to precedence and language rules.
3. Describe why this example is useful: quantity * price + tax is an expression.

## Summary

- An expression combines values, variables and operations to produce a value.
- An expression yields a value; a statement performs a complete action.
