---
id: c32-t003
title: "HTTP methods and status codes"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [fastapi, backend, http-methods-and-status-codes]
objectives:
  - "Explain HTTP methods and status codes in an interview."
  - "Implement a reliable secure backend endpoint."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 32 review draft.
---
## Interview Question

**HTTP methods and status codes**

## Short Interview Definition

GET reads, POST creates/actions, PUT replaces, PATCH partially updates and DELETE removes; status codes describe outcomes.

## Technical Definition

2xx success, 4xx client errors, 5xx server errors; 201 for creation, 204 no body, 400 invalid input, 401 unauthenticated, 403 forbidden, 404 missing, 409 conflict, 429 throttled.

## Detailed Explanation

**Meaning:** GET reads, POST creates/actions, PUT replaces, PATCH partially updates and DELETE removes; status codes describe outcomes.

**Execution details:** 2xx success, 4xx client errors, 5xx server errors; 201 for creation, 204 no body, 400 invalid input, 401 unauthenticated, 403 forbidden, 404 missing, 409 conflict, 429 throttled.

**Production example:** Return 201 with Location after creating an order.

**Critical failure mode:** Returning HTTP 200 for errors, making clients and monitoring unreliable.

## Simple Explanation

GET reads, POST creates/actions, PUT replaces, PATCH partially updates and DELETE removes; status codes describe outcomes. A reliable API behaves like a carefully controlled service counter: it checks the request, does only the permitted work and returns a predictable answer.

## Why It Matters

Return 201 with Location after creating an order. Clear contracts and failure handling prevent costly client and production issues.

## How It Works Internally

1. Receive and validate the HTTP request and caller identity.
2. 2xx success, 4xx client errors, 5xx server errors; 201 for creation, 204 no body, 400 invalid input, 401 unauthenticated, 403 forbidden, 404 missing, 409 conflict, 429 throttled.
3. Apply business rules and access controls before returning data.
4. Return documented status/response and record safe diagnostics.

## Visual Explanation

This diagram shows how **HTTP methods and status codes** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
sequenceDiagram
  participant C as Client (browser / app)
  participant S as Web server / API
  C->>S: GET /api/orders/42 HTTP/1.1<br/>Headers: Host, Authorization
  S->>S: Route, authenticate, run handler
  S-->>C: 200 OK + JSON body
  Note over C,S: HTTPS = same messages encrypted with TLS
```

## Real-World Example

Return 201 with Location after creating an order.

## Common Mistakes

- Returning HTTP 200 for errors, making clients and monitoring unreliable.
- Ignoring authentication, validation, timeout budgets or structured logs.

## Troubleshooting

**Specific issue:** Returning HTTP 200 for errors, making clients and monitoring unreliable.

Reproduce with a minimal HTTP request; inspect method, URL, payload, status, correlation ID, exception and dependency latency. Compare the response to OpenAPI and test unauthorized access.

## Interview Questions

### Q: HTTP methods and status codes?
> level: Basic | type: Definition

GET reads, POST creates/actions, PUT replaces, PATCH partially updates and DELETE removes; status codes describe outcomes.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

2xx success, 4xx client errors, 5xx server errors; 201 for creation, 204 no body, 400 invalid input, 401 unauthenticated, 403 forbidden, 404 missing, 409 conflict, 429 throttled.

### Q: Describe a production scenario and risk.
> level: Advanced | type: Scenario-based

Return 201 with Location after creating an order. **Risk:** Returning HTTP 200 for errors, making clients and monitoring unreliable.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid for http methods and status codes?</summary>

**Answer:** Returning HTTP 200 for errors, making clients and monitoring unreliable.

</details>

## Practice

1. Map six API scenarios to correct method and status.
2. Write one success, one validation-error and one authorization-error test.

## Summary

- GET reads, POST creates/actions, PUT replaces, PATCH partially updates and DELETE removes; status codes describe outcomes.
- 2xx success, 4xx client errors, 5xx server errors; 201 for creation, 204 no body, 400 invalid input, 401 unauthenticated, 403 forbidden, 404 missing, 409 conflict, 429 throttled.
- **Avoid:** Returning HTTP 200 for errors, making clients and monitoring unreliable.
