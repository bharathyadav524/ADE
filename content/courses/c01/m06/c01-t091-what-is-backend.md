---
id: c01-t091
title: What is Backend?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- web-api-fundamentals
- what-is-backend
objectives:
- Define what is backend in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t090
related:
- c01-t092
glossary:
- term: What is Backend
  definition: Backend is the server-side part of an application that handles logic, data and integrations.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is Backend?**

## Technical Definition

Backend is the server-side part of an application that handles logic, data and integrations.

## Detailed Explanation

The backend receives requests, authenticates, runs business rules and accesses storage.

**Important distinction:** A static GitHub Pages app can have no backend.

## Simple Explanation

Think about this example: An API checks a user's permissions before returning ticket details. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

An API checks a user's permissions before returning ticket details. Understanding the mechanism helps explain why the system behaves this way: The backend receives requests, authenticates, runs business rules and accesses storage.

## How It Works Internally

1. **Identify the system or input.** An API checks a user's permissions before returning ticket details.
2. **Understand the mechanism.** The backend receives requests, authenticates, runs business rules and accesses storage.
3. **Check the result and limitations.** A static GitHub Pages app can have no backend.

## Visual Explanation

This diagram shows how **What is Backend?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  U["User"] --> FE["Frontend<br/>HTML, CSS, JS in browser"]
  FE -->|"HTTP / JSON"| BE["Backend API<br/>business logic, auth"]
  BE --> DB[("Database")]
  BE --> EXT["External services"]
```

## Real-World Example

An API checks a user's permissions before returning ticket details.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is Backend** | Backend is the server-side part of an application that handles logic, data and integrations. |
| **Important limitation or related concept** | A static GitHub Pages app can have no backend. |

## Common Mistakes

- A static GitHub Pages app can have no backend.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is Backend?
> level: Basic | type: Definition | exp: Fresher

Backend is the server-side part of an application that handles logic, data and integrations.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

The backend receives requests, authenticates, runs business rules and accesses storage.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

A static GitHub Pages app can have no backend. For example, An API checks a user's permissions before returning ticket details.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: The backend receives requests, authenticates, runs business rules and accesses storage.
3. Describe why this example is useful: An API checks a user's permissions before returning ticket details.

## Summary

- Backend is the server-side part of an application that handles logic, data and integrations.
- A static GitHub Pages app can have no backend.
