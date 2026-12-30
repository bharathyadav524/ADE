---
id: c01-t103
title: What is Authorization?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- web-api-fundamentals
- what-is-authorization
objectives:
- Define what is authorization in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t102
related:
- c01-t104
glossary:
- term: What is Authorization
  definition: Authorization determines which actions an authenticated identity is allowed to perform.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is Authorization?**

## Technical Definition

Authorization determines which actions an authenticated identity is allowed to perform.

## Detailed Explanation

The server checks roles, permissions or policy for each protected operation.

**Important distinction:** Do not rely on hidden frontend buttons for authorization.

## Simple Explanation

Think about this example: A reader can view a report but cannot delete it. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A reader can view a report but cannot delete it. Understanding the mechanism helps explain why the system behaves this way: The server checks roles, permissions or policy for each protected operation.

## How It Works Internally

1. **Identify the system or input.** A reader can view a report but cannot delete it.
2. **Understand the mechanism.** The server checks roles, permissions or policy for each protected operation.
3. **Check the result and limitations.** Do not rely on hidden frontend buttons for authorization.

## Visual Explanation

This diagram shows how **What is Authorization?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  U["User / app"] -->|"1 Who are you?"| AUTHN["Authentication<br/>password, MFA, token"]
  AUTHN -->|"identity verified"| AUTHZ["Authorization<br/>roles, permissions, policies"]
  AUTHZ -->|"allowed"| R["Resource"]
  AUTHZ -->|"denied"| X["403 Forbidden"]
  AUTHN -->|"failed"| Y["401 Unauthorized"]
```

## Real-World Example

A reader can view a report but cannot delete it.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is Authorization** | Authorization determines which actions an authenticated identity is allowed to perform. |
| **Important limitation or related concept** | Do not rely on hidden frontend buttons for authorization. |

## Common Mistakes

- Do not rely on hidden frontend buttons for authorization.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is Authorization?
> level: Basic | type: Definition | exp: Fresher

Authorization determines which actions an authenticated identity is allowed to perform.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

The server checks roles, permissions or policy for each protected operation.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Do not rely on hidden frontend buttons for authorization. For example, A reader can view a report but cannot delete it.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: The server checks roles, permissions or policy for each protected operation.
3. Describe why this example is useful: A reader can view a report but cannot delete it.

## Summary

- Authorization determines which actions an authenticated identity is allowed to perform.
- Do not rely on hidden frontend buttons for authorization.
