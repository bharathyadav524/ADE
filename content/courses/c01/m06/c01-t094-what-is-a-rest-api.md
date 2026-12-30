---
id: c01-t094
title: What is a REST API?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- web-api-fundamentals
- what-is-a-rest-api
objectives:
- Define what is a rest api in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t093
related:
- c01-t095
glossary:
- term: What is a REST API
  definition: A REST API is an HTTP API designed around resources, representations and stateless interactions.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is a REST API?**

## Technical Definition

A REST API is an HTTP API designed around resources, representations and stateless interactions.

## Detailed Explanation

Clients use HTTP methods and resource URLs; servers return status and representations.

**Important distinction:** REST is an architectural style, not a single wire format.

## Simple Explanation

Think about this example: GET /tickets/42 retrieves a ticket representation. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

GET /tickets/42 retrieves a ticket representation. Understanding the mechanism helps explain why the system behaves this way: Clients use HTTP methods and resource URLs; servers return status and representations.

## How It Works Internally

1. **Identify the system or input.** GET /tickets/42 retrieves a ticket representation.
2. **Understand the mechanism.** Clients use HTTP methods and resource URLs; servers return status and representations.
3. **Check the result and limitations.** REST is an architectural style, not a single wire format.

## Visual Explanation

This diagram shows how **What is a REST API?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

GET /tickets/42 retrieves a ticket representation.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is a REST API** | A REST API is an HTTP API designed around resources, representations and stateless interactions. |
| **Important limitation or related concept** | REST is an architectural style, not a single wire format. |

## Common Mistakes

- REST is an architectural style, not a single wire format.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is a REST API?
> level: Basic | type: Definition | exp: Fresher

A REST API is an HTTP API designed around resources, representations and stateless interactions.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

Clients use HTTP methods and resource URLs; servers return status and representations.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

REST is an architectural style, not a single wire format. For example, GET /tickets/42 retrieves a ticket representation.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: Clients use HTTP methods and resource URLs; servers return status and representations.
3. Describe why this example is useful: GET /tickets/42 retrieves a ticket representation.

## Summary

- A REST API is an HTTP API designed around resources, representations and stateless interactions.
- REST is an architectural style, not a single wire format.
