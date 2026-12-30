---
id: c01-t098
title: What are GET, POST, PUT, PATCH, and DELETE?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- web-api-fundamentals
- what-are-get-post-put-patch-and-delete
objectives:
- Define what are get, post, put, patch, and delete in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t097
related:
- c01-t099
glossary:
- term: What are GET, POST, PUT, PATCH, and DELETE
  definition: 'HTTP methods communicate intended operations: GET reads, POST submits, PUT replaces, PATCH partially
    updates, DELETE removes.'
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What are GET, POST, PUT, PATCH, and DELETE?**

## Technical Definition

HTTP methods communicate intended operations: GET reads, POST submits, PUT replaces, PATCH partially updates, DELETE removes.

## Detailed Explanation

The server routes based on method and path, validates input and applies rules.

**Important distinction:** PUT is generally idempotent; POST is not necessarily idempotent.

## Simple Explanation

Think about this example: PATCH /tickets/42 changes a ticket priority. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

PATCH /tickets/42 changes a ticket priority. Understanding the mechanism helps explain why the system behaves this way: The server routes based on method and path, validates input and applies rules.

## How It Works Internally

1. **Identify the system or input.** PATCH /tickets/42 changes a ticket priority.
2. **Understand the mechanism.** The server routes based on method and path, validates input and applies rules.
3. **Check the result and limitations.** PUT is generally idempotent; POST is not necessarily idempotent.

## Visual Explanation

Concept map for **What are GET, POST, PUT, PATCH, and DELETE?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Web & API Fundamentals"] --> T(["What are GET, POST, PUT,<br/>PATCH, and DELETE?"])
  T --> D["What it is<br/>HTTP methods communicate intended<br/>operations: GET reads, POST<br/>submits, PUT replaces, PATCH<br/>partially updates, DELETE ..."]
  T --> W["Why it matters<br/>PATCH /tickets/42 changes a ticket<br/>priority."]
  D --> E["Real example<br/>PATCH /tickets/42 changes a ticket<br/>priority."]
  D --> M["Watch out<br/>PUT is generally idempotent, POST<br/>is not necessarily idempotent."]
```

## Real-World Example

PATCH /tickets/42 changes a ticket priority.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What are GET, POST, PUT, PATCH, and DELETE** | HTTP methods communicate intended operations: GET reads, POST submits, PUT replaces, PATCH partially updates, DELETE removes. |
| **Important limitation or related concept** | PUT is generally idempotent; POST is not necessarily idempotent. |

## Common Mistakes

- PUT is generally idempotent; POST is not necessarily idempotent.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What are GET, POST, PUT, PATCH, and DELETE?
> level: Basic | type: Definition | exp: Fresher

HTTP methods communicate intended operations: GET reads, POST submits, PUT replaces, PATCH partially updates, DELETE removes.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

The server routes based on method and path, validates input and applies rules.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

PUT is generally idempotent; POST is not necessarily idempotent. For example, PATCH /tickets/42 changes a ticket priority.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: The server routes based on method and path, validates input and applies rules.
3. Describe why this example is useful: PATCH /tickets/42 changes a ticket priority.

## Summary

- HTTP methods communicate intended operations: GET reads, POST submits, PUT replaces, PATCH partially updates, DELETE removes.
- PUT is generally idempotent; POST is not necessarily idempotent.
