---
id: c01-t094
title: "What is a REST API?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [web, api, rest]
objectives:
  - "Define REST and its constraints."
  - "Design resource-based URLs."
  - "Map CRUD to HTTP methods."
prerequisites: [c01-t093]
related: [c01-t095]
glossary:
  - term: "REST API"
    definition: "A web API following REST principles: resources identified by URLs and manipulated with standard HTTP methods."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a REST API?**

## Technical Definition

A **REST API** (Representational State Transfer) is a web API that follows REST architectural constraints: **resources** identified by **URLs** (`/customers/42`), manipulated with **standard HTTP methods** (GET, POST, PUT, PATCH, DELETE), **stateless** requests (each carries all needed information, such as a token), representations usually in **JSON**, cacheable responses and a uniform interface with meaningful **status codes**.

## Simple Explanation

REST treats everything as a noun with an address — `/customers`, `/orders/7` — and uses a small set of verbs — GET (read), POST (create), PUT/PATCH (update), DELETE (remove).

## Why It Matters

REST is the dominant style for SaaS and internal APIs. ADF has a REST connector and Web activity; Python uses `requests`. Knowing REST conventions lets you predict endpoints, handle pagination and interpret errors quickly.

## How It Works Internally

1. Model the domain as resources and collections.
2. Give each a URL; use nesting for relationships (`/customers/42/orders`).
3. Use methods for actions instead of verbs in URLs (not `/getCustomer`).
4. Each request is stateless and authenticated.
5. Return JSON with proper status codes; support filtering, sorting and pagination via query parameters.

## Visual Explanation

![REST resources and methods](images/courses/c01/rest-methods.svg "REST resources and methods")

## Practical Implementation

Try it yourself:

```python
customers = {}
next_id = 1

def rest(method, path, body=None):
    global next_id
    parts = path.strip("/").split("/")
    if parts[0] != "customers": return 404, None
    cid = int(parts[1]) if len(parts) > 1 else None
    if method == "POST" and cid is None:
        customers[next_id] = body; next_id += 1; return 201, {"id": next_id - 1, **body}
    if method == "GET" and cid is None: return 200, list(customers.values())
    if cid not in customers: return 404, None
    if method == "GET": return 200, customers[cid]
    if method == "PATCH": customers[cid].update(body); return 200, customers[cid]
    if method == "DELETE": del customers[cid]; return 204, None

print(rest("POST", "/customers", {"name": "Asha", "city": "HYD"}))
print(rest("PATCH", "/customers/1", {"city": "Pune"}))
print(rest("GET", "/customers/1"))
print(rest("DELETE", "/customers/1"))
print(rest("GET", "/customers/1"))
```

## Expected Output

```output
(201, {'id': 1, 'name': 'Asha', 'city': 'HYD'})
(200, {'name': 'Asha', 'city': 'Pune'})
(200, {'name': 'Asha', 'city': 'Pune'})
(204, None)
(404, None)
```

## Comparisons

| REST | SOAP |
|---|---|
| Architectural style | Protocol with strict standard |
| JSON (mostly), lightweight | XML envelopes |
| HTTP methods + URLs | Usually POST to one endpoint |
| OpenAPI docs | WSDL contract |

## Common Mistakes

- Verbs in URLs (`/createOrder`) instead of methods on resources.
- Returning 200 for every error with `{"error": ...}` inside.
- Breaking changes without versioning.

## Interview Questions

### Q: What is a REST API?
> level: Basic | type: Definition | exp: Fresher

A web API following REST principles: resources identified by URLs, manipulated with HTTP methods, stateless requests, usually JSON representations and meaningful status codes.

### Q: What does stateless mean in REST?
> level: Intermediate | type: Conceptual | exp: 1–2 years

The server stores no client session between requests; each request carries everything needed, such as the auth token and parameters. This makes scaling across many servers simple.

### Q: How do you design REST endpoints for customers and their orders?
> level: Intermediate | type: Architecture | exp: 1–2 years

`GET /customers`, `POST /customers`, `GET/PATCH/DELETE /customers/{id}`, `GET /customers/{id}/orders`, with query parameters for filters and pagination (`?status=paid&page=2`) and versioning such as `/v1`.

## Practice

1. Add a `PUT` that replaces the whole customer.
2. Design endpoints for courses and lessons in this portal.

## Summary

- REST = **resources + HTTP methods + stateless**.
- Nouns in URLs, verbs as methods.
- Use correct status codes and versioning.
