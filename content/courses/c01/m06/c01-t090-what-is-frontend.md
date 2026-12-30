---
id: c01-t090
title: What is Frontend?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- web-api-fundamentals
- what-is-frontend
objectives:
- Define what is frontend in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t089
related:
- c01-t091
glossary:
- term: What is Frontend
  definition: Frontend is the user-facing part of an application running in a browser or client.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is Frontend?**

## Technical Definition

Frontend is the user-facing part of an application running in a browser or client.

## Detailed Explanation

HTML structures content, CSS styles it, and JavaScript handles interaction.

**Important distinction:** Frontend validation alone cannot protect a backend.

## Simple Explanation

Think about this example: A React course page displays lesson text and navigation. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A React course page displays lesson text and navigation. Understanding the mechanism helps explain why the system behaves this way: HTML structures content, CSS styles it, and JavaScript handles interaction.

## How It Works Internally

1. **Identify the system or input.** A React course page displays lesson text and navigation.
2. **Understand the mechanism.** HTML structures content, CSS styles it, and JavaScript handles interaction.
3. **Check the result and limitations.** Frontend validation alone cannot protect a backend.

## Visual Explanation

This diagram shows how **What is Frontend?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  U["User"] --> FE["Frontend<br/>HTML, CSS, JS in browser"]
  FE -->|"HTTP / JSON"| BE["Backend API<br/>business logic, auth"]
  BE --> DB[("Database")]
  BE --> EXT["External services"]
```

## Real-World Example

A React course page displays lesson text and navigation.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is Frontend** | Frontend is the user-facing part of an application running in a browser or client. |
| **Important limitation or related concept** | Frontend validation alone cannot protect a backend. |

## Common Mistakes

- Frontend validation alone cannot protect a backend.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is Frontend?
> level: Basic | type: Definition | exp: Fresher

Frontend is the user-facing part of an application running in a browser or client.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

HTML structures content, CSS styles it, and JavaScript handles interaction.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Frontend validation alone cannot protect a backend. For example, A React course page displays lesson text and navigation.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: HTML structures content, CSS styles it, and JavaScript handles interaction.
3. Describe why this example is useful: A React course page displays lesson text and navigation.

## Summary

- Frontend is the user-facing part of an application running in a browser or client.
- Frontend validation alone cannot protect a backend.
