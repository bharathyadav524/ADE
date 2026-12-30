---
id: c32-t008
title: "Path and query parameters"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [fastapi, backend, path-and-query-parameters]
objectives:
  - "Explain Path and query parameters in an interview."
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

**Path and query parameters**

## Short Interview Definition

Path parameters identify resources in URLs; query parameters provide optional filters, pagination and sorting.

## Technical Definition

FastAPI infers parameters from path template and function signature; types and Query constraints validate input.

## Detailed Explanation

**Meaning:** Path parameters identify resources in URLs; query parameters provide optional filters, pagination and sorting.

**Execution details:** FastAPI infers parameters from path template and function signature; types and Query constraints validate input.

**Production example:** GET /orders/42?include_items=true&page=2.

**Critical failure mode:** Using query parameters for secrets or failing to bound page size.

## Simple Explanation

Path parameters identify resources in URLs; query parameters provide optional filters, pagination and sorting. A reliable API behaves like a carefully controlled service counter: it checks the request, does only the permitted work and returns a predictable answer.

## Why It Matters

GET /orders/42?include_items=true&page=2. Clear contracts and failure handling prevent costly client and production issues.

## How It Works Internally

1. Receive and validate the HTTP request and caller identity.
2. FastAPI infers parameters from path template and function signature; types and Query constraints validate input.
3. Apply business rules and access controls before returning data.
4. Return documented status/response and record safe diagnostics.

## Visual Explanation

Concept map for **Path and query parameters**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["APIs, FastAPI & Backend Engineering<br/>module: FastAPI Basics"] --> T(["Path and query parameters"])
  T --> D["What it is<br/>FastAPI infers parameters from<br/>path template and function<br/>signature, types and Query<br/>constraints validate input."]
  T --> W["Why it matters<br/>GET<br/>/orders/42?include_items=true&page=2."]
  D --> E["Real example<br/>GET<br/>/orders/42?include_items=true&page=2."]
  D --> M["Watch out<br/>Using query parameters for secrets<br/>or failing to bound page size."]
```

## Real-World Example

GET /orders/42?include_items=true&page=2.

## Platform Syntax Reference

```python
from fastapi import Query
@app.get("/orders/{order_id}")
def get_order(order_id: int, page: int = Query(1, ge=1, le=100)): return {"id":order_id,"page":page}
```

**Reference only:** Illustrative code; dependencies and surrounding application context may be required.

## Common Mistakes

- Using query parameters for secrets or failing to bound page size.
- Ignoring authentication, validation, timeout budgets or structured logs.

## Troubleshooting

**Specific issue:** Using query parameters for secrets or failing to bound page size.

Reproduce with a minimal HTTP request; inspect method, URL, payload, status, correlation ID, exception and dependency latency. Compare the response to OpenAPI and test unauthorized access.

## Interview Questions

### Q: Path and query parameters?
> level: Basic | type: Definition

Path parameters identify resources in URLs; query parameters provide optional filters, pagination and sorting.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

FastAPI infers parameters from path template and function signature; types and Query constraints validate input.

### Q: Describe a production scenario and risk.
> level: Advanced | type: Scenario-based

GET /orders/42?include_items=true&page=2. **Risk:** Using query parameters for secrets or failing to bound page size.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid for path and query parameters?</summary>

**Answer:** Using query parameters for secrets or failing to bound page size.

</details>

## Practice

1. Validate item_id as integer and limit page size to 100.
2. Write one success, one validation-error and one authorization-error test.

## Summary

- Path parameters identify resources in URLs; query parameters provide optional filters, pagination and sorting.
- FastAPI infers parameters from path template and function signature; types and Query constraints validate input.
- **Avoid:** Using query parameters for secrets or failing to bound page size.
