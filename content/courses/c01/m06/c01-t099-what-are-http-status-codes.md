---
id: c01-t099
title: "What are HTTP Status Codes?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [web, http, status-codes]
objectives:
  - "Know the status code classes."
  - "Explain the most common codes."
  - "Decide retry behaviour from codes."
prerequisites: [c01-t098]
related: [c01-t100]
glossary:
  - term: "HTTP status code"
    definition: "A three-digit number in a response that indicates the result of the request."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What are HTTP Status Codes?**

## Technical Definition

**HTTP status codes** are three-digit numbers in every response that summarize the result. Classes: **1xx** informational, **2xx** success (200 OK, 201 Created, 204 No Content), **3xx** redirection (301, 302, 304 Not Modified), **4xx** client errors (400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 409 Conflict, 429 Too Many Requests), **5xx** server errors (500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable, 504 Gateway Timeout).

## Simple Explanation

Status codes are like traffic signals: 2xx green (done), 3xx go elsewhere, 4xx you did something wrong, 5xx the server has a problem.

## Why It Matters

Pipelines decide what to do from the code: retry 429/5xx with backoff, fail fast on 400/401/403/404 and alert, follow 3xx. Monitoring dashboards group errors by code class.

## How It Works Internally

1. The server application or a proxy chooses the code.
2. Clients read the first digit to know the category.
3. Libraries may raise exceptions for 4xx/5xx (e.g. `raise_for_status()`).
4. Some codes come with important headers: 301/302 `Location`, 429/503 `Retry-After`, 401 `WWW-Authenticate`.

## Visual Explanation

![Status code classes](images/courses/c01/http-status-families.svg "Status code classes")

## Practical Implementation

Try it yourself:

```python
from http import HTTPStatus

RETRY = {429, 500, 502, 503, 504}

def action(code):
    if 200 <= code < 300: return "success"
    if 300 <= code < 400: return "follow redirect"
    if code in RETRY:     return "retry with backoff"
    if 400 <= code < 500: return "fix request / credentials - do not retry"
    return "unexpected"

for code in [200, 201, 204, 301, 400, 401, 403, 404, 429, 500, 503]:
    print(code, HTTPStatus(code).phrase.ljust(22), "->", action(code))
```

## Expected Output

```output
200 OK                     -> success
201 Created                -> success
204 No Content             -> success
301 Moved Permanently      -> follow redirect
400 Bad Request            -> fix request / credentials - do not retry
401 Unauthorized           -> fix request / credentials - do not retry
403 Forbidden              -> fix request / credentials - do not retry
404 Not Found              -> fix request / credentials - do not retry
429 Too Many Requests      -> retry with backoff
500 Internal Server Error  -> retry with backoff
503 Service Unavailable    -> retry with backoff
```

## Comparisons

| 401 Unauthorized | 403 Forbidden |
|---|---|
| Not authenticated (missing/invalid/expired token) | Authenticated but not allowed |
| Fix: get a valid token | Fix: grant permission/role |

## Common Mistakes

- Retrying 400/404 endlessly.
- Treating 401 and 403 as the same problem.
- APIs returning 200 with an error message inside — check the body too when needed.

## Interview Questions

### Q: What are HTTP status codes?
> level: Basic | type: Definition | exp: Fresher

Three-digit codes in a response that indicate the outcome: 2xx success, 3xx redirection, 4xx client error, 5xx server error.

### Q: What is the difference between 401 and 403?
> level: Intermediate | type: Comparison | exp: 1–2 years

401 means the request lacks valid authentication (no/expired token). 403 means the identity is known but lacks permission for the resource.

### Q: Which status codes should an ingestion pipeline retry?
> level: Intermediate | type: Production engineering | exp: 1–2 years

Transient ones: 429 (respect Retry-After), 500, 502, 503, 504 and network timeouts, using exponential backoff with a retry limit. Do not retry 400, 401, 403, 404 or 409 without changing something.

## Practice

1. Look up 418 and 422 and explain when 422 is used.
2. Write a retry loop that backs off 1, 2, 4 seconds for 503.

## Summary

- **2xx ok, 3xx redirect, 4xx client, 5xx server**.
- 401 = who are you? 403 = not allowed.
- Retry 429/5xx, not 4xx.
