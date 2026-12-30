---
id: c01-t093
title: What is an API?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- web-api-fundamentals
- what-is-an-api
objectives:
- Define what is an api in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t092
related:
- c01-t094
glossary:
- term: What is an API
  definition: An application programming interface (API) is a defined way for software components to interact.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is an API?**

## Technical Definition

An application programming interface (API) is a defined way for software components to interact.

## Detailed Explanation

An API defines operations, inputs, outputs and error behavior.

**Important distinction:** An API does not have to use HTTP; library functions are APIs too.

## Simple Explanation

Think about this example: A Python script calls an inventory API. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A Python script calls an inventory API. Understanding the mechanism helps explain why the system behaves this way: An API defines operations, inputs, outputs and error behavior.

## How It Works Internally

1. **Identify the system or input.** A Python script calls an inventory API.
2. **Understand the mechanism.** An API defines operations, inputs, outputs and error behavior.
3. **Check the result and limitations.** An API does not have to use HTTP; library functions are APIs too.

## Visual Explanation

This diagram shows how **What is an API?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
sequenceDiagram
  participant App as Client app
  participant API as API (contract)
  participant Svc as Service + database
  App->>API: POST /orders {item, qty}
  API->>API: validate + authorize
  API->>Svc: create order
  Svc-->>API: order_id = 501
  API-->>App: 201 Created {order_id: 501}
```

## Real-World Example

A Python script calls an inventory API.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is an API** | An application programming interface (API) is a defined way for software components to interact. |
| **Important limitation or related concept** | An API does not have to use HTTP; library functions are APIs too. |

## Common Mistakes

- An API does not have to use HTTP; library functions are APIs too.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is an API?
> level: Basic | type: Definition | exp: Fresher

An application programming interface (API) is a defined way for software components to interact.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

An API defines operations, inputs, outputs and error behavior.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

An API does not have to use HTTP; library functions are APIs too. For example, A Python script calls an inventory API.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: An API defines operations, inputs, outputs and error behavior.
3. Describe why this example is useful: A Python script calls an inventory API.

## Summary

- An application programming interface (API) is a defined way for software components to interact.
- An API does not have to use HTTP; library functions are APIs too.
