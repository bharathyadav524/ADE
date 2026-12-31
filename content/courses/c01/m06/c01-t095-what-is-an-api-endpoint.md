---
id: c01-t095
title: "What is an API Endpoint?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [web, api, endpoint]
objectives:
  - "Define an endpoint."
  - "Read path and query parameters."
  - "Build endpoint URLs safely."
prerequisites: [c01-t094]
related: [c01-t096]
glossary:
  - term: "API endpoint"
    definition: "A specific URL (plus HTTP method) where an API exposes one resource or operation."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is an API Endpoint?**

## Technical Definition

An **API endpoint** is a **specific URL, combined with an HTTP method**, at which an API exposes a resource or operation — for example `GET https://api.shop.com/v1/customers/42`. It is composed of a **base URL** (scheme, host, version) and a **path**, and may include **path parameters** (`/customers/{id}`) and **query parameters** (`?status=paid&page=2`).

## Simple Explanation

If an API is a building, endpoints are the individual doors, each with a sign saying what you get there.

## Why It Matters

Ingestion pipelines are configured endpoint by endpoint: base URL in a linked service, relative URL with parameters per dataset, pagination rules per endpoint. Building URLs correctly (encoding spaces and special characters) avoids subtle 400/404 errors.

## How It Works Internally

1. The client combines base URL + path + query string.
2. Special characters are **URL-encoded** (`space` → `%20`).
3. The server's router matches method + path pattern to a handler.
4. Path parameters are extracted (`id=42`); query parameters filter or paginate.

## Visual Explanation

![Parts of an endpoint URL](images/courses/c01/endpoint-anatomy.svg "Parts of an endpoint URL")

## Practical Implementation

Try it yourself:

```python
from urllib.parse import urlencode, urlparse, parse_qs, quote
import re

base = "https://api.shop.com/v1"
customer_id = 42
params = {"status": "paid", "city": "New Delhi", "page": 2}
url = f"{base}/customers/{customer_id}/orders?{urlencode(params)}"
print(url)

u = urlparse(url)
print("Path:", u.path)
print("Query:", parse_qs(u.query))
match = re.fullmatch(r"/v1/customers/(\d+)/orders", u.path)
print("Router extracted id =", match.group(1))
print("Encoded file name:", quote("sales report 2026.csv"))
```

## Expected Output

```output
https://api.shop.com/v1/customers/42/orders?status=paid&city=New+Delhi&page=2
Path: /v1/customers/42/orders
Query: {'status': ['paid'], 'city': ['New Delhi'], 'page': ['2']}
Router extracted id = 42
Encoded file name: sales%20report%202026.csv
```

## Comparisons

| Path parameter | Query parameter |
|---|---|
| Identifies a resource | Filters/sorts/paginates |
| `/customers/42` | `?status=paid&page=2` |
| Required | Usually optional |

## Common Mistakes

- Concatenating strings with unencoded spaces or `&` in values.
- Mixing up base URL and relative URL in ADF, producing double slashes or missing version.
- Calling a deprecated endpoint version.

## Interview Questions

### Q: What is an API endpoint?
> level: Basic | type: Definition | exp: Fresher

A specific URL plus HTTP method where an API exposes a resource or operation, such as `GET /v1/customers/42`.

### Q: What is the difference between path and query parameters?
> level: Basic | type: Comparison | exp: Fresher

Path parameters are part of the path and identify a specific resource (`/customers/42`). Query parameters follow `?` and modify the request, such as filtering, sorting or pagination.

### Q: How would you parameterize API endpoints in ADF for many entities?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Store base URL in the REST linked service, keep relative URLs and parameters in a control table or JSON array, loop with ForEach, and build the relative URL with dynamic content like `@concat('/v1/', item().entity, '?updated_since=', variables('watermark'))`.

## Practice

1. Build a URL for page 3 of paid orders in Hyderabad.
2. Decode `%20` and `%2F` with `unquote`.

## Summary

- Endpoint = **method + URL** for one operation.
- Base URL + path (+ path params) + query params.
- Always URL-encode values.
