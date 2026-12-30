---
id: c01-t133
title: What is Unit Testing?
status: review
sample: false
difficulty: Beginner
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- software-development-fundamentals
- what-is-unit-testing
objectives:
- Define what is unit testing in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t132
related:
- c01-t134
glossary:
- term: What is Unit Testing
  definition: Unit testing checks a small component in isolation against expected behavior.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is Unit Testing?**

## Technical Definition

Unit testing checks a small component in isolation against expected behavior.

## Detailed Explanation

A test invokes a function with controlled inputs and asserts its outputs.

**Important distinction:** Unit tests do not prove that all services integrate correctly.

## Simple Explanation

Think about this example: A test verifies that tax(100,0.18) returns 18. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A test verifies that tax(100,0.18) returns 18. Understanding the mechanism helps explain why the system behaves this way: A test invokes a function with controlled inputs and asserts its outputs.

## How It Works Internally

1. **Identify the system or input.** A test verifies that tax(100,0.18) returns 18.
2. **Understand the mechanism.** A test invokes a function with controlled inputs and asserts its outputs.
3. **Check the result and limitations.** Unit tests do not prove that all services integrate correctly.

## Visual Explanation

This diagram shows how **What is Unit Testing?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  E2E["End-to-end tests<br/>few, slow, full system"] --> INT["Integration tests<br/>components together"]
  INT --> UNIT["Unit tests<br/>many, fast, one function"]
```

## Real-World Example

A test verifies that tax(100,0.18) returns 18.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is Unit Testing** | Unit testing checks a small component in isolation against expected behavior. |
| **Important limitation or related concept** | Unit tests do not prove that all services integrate correctly. |

## Common Mistakes

- Unit tests do not prove that all services integrate correctly.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is Unit Testing?
> level: Basic | type: Definition | exp: Fresher

Unit testing checks a small component in isolation against expected behavior.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

A test invokes a function with controlled inputs and asserts its outputs.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Unit tests do not prove that all services integrate correctly. For example, A test verifies that tax(100,0.18) returns 18.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: A test invokes a function with controlled inputs and asserts its outputs.
3. Describe why this example is useful: A test verifies that tax(100,0.18) returns 18.

## Summary

- Unit testing checks a small component in isolation against expected behavior.
- Unit tests do not prove that all services integrate correctly.
