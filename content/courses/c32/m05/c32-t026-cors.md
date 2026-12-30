---
id: c32-t026
title: "CORS"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [fastapi, backend, cors]
objectives:
  - "Explain CORS in an interview."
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

**CORS**

## Short Interview Definition

CORS is a browser-enforced mechanism controlling which web origins may read cross-origin responses.

## Technical Definition

Preflight OPTIONS checks allowed origins, methods and headers; server emits Access-Control-* headers; it is not authentication.

## Detailed Explanation

**Meaning:** CORS is a browser-enforced mechanism controlling which web origins may read cross-origin responses.

**Execution details:** Preflight OPTIONS checks allowed origins, methods and headers; server emits Access-Control-* headers; it is not authentication.

**Production example:** Allow https://portal.example.com to call a FastAPI backend.

**Critical failure mode:** Using allow_origins=['*'] with credentials or assuming CORS protects non-browser clients.

## Simple Explanation

CORS is a browser-enforced mechanism controlling which web origins may read cross-origin responses. A reliable API behaves like a carefully controlled service counter: it checks the request, does only the permitted work and returns a predictable answer.

## Why It Matters

Allow https://portal.example.com to call a FastAPI backend. Clear contracts and failure handling prevent costly client and production issues.

## How It Works Internally

1. Receive and validate the HTTP request and caller identity.
2. Preflight OPTIONS checks allowed origins, methods and headers; server emits Access-Control-* headers; it is not authentication.
3. Apply business rules and access controls before returning data.
4. Return documented status/response and record safe diagnostics.

## Visual Explanation

This diagram shows how **CORS** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  REQ["request"] --> M1["CORS middleware"] --> M2["logging / timing middleware"] --> APP["route handler"]
  APP --> M2b["add headers"] --> RES["response"]
```

## Real-World Example

Allow https://portal.example.com to call a FastAPI backend.

## Platform Syntax Reference

```python
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(CORSMiddleware, allow_origins=["https://portal.example.com"], allow_methods=["GET","POST"], allow_headers=["Authorization","Content-Type"])
```

**Reference only:** Illustrative code; dependencies and surrounding application context may be required.

## Common Mistakes

- Using allow_origins=['*'] with credentials or assuming CORS protects non-browser clients.
- Ignoring authentication, validation, timeout budgets or structured logs.

## Troubleshooting

**Specific issue:** Using allow_origins=['*'] with credentials or assuming CORS protects non-browser clients.

Reproduce with a minimal HTTP request; inspect method, URL, payload, status, correlation ID, exception and dependency latency. Compare the response to OpenAPI and test unauthorized access.

## Interview Questions

### Q: CORS?
> level: Basic | type: Definition

CORS is a browser-enforced mechanism controlling which web origins may read cross-origin responses.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Preflight OPTIONS checks allowed origins, methods and headers; server emits Access-Control-* headers; it is not authentication.

### Q: Describe a production scenario and risk.
> level: Advanced | type: Scenario-based

Allow https://portal.example.com to call a FastAPI backend. **Risk:** Using allow_origins=['*'] with credentials or assuming CORS protects non-browser clients.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid for cors?</summary>

**Answer:** Using allow_origins=['*'] with credentials or assuming CORS protects non-browser clients.

</details>

## Practice

1. Configure exact origins and test preflight requests.
2. Write one success, one validation-error and one authorization-error test.

## Summary

- CORS is a browser-enforced mechanism controlling which web origins may read cross-origin responses.
- Preflight OPTIONS checks allowed origins, methods and headers; server emits Access-Control-* headers; it is not authentication.
- **Avoid:** Using allow_origins=['*'] with credentials or assuming CORS protects non-browser clients.
