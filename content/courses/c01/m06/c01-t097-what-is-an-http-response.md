---
id: c01-t097
title: "What is an HTTP Response?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [web, http, response]
objectives:
  - "Describe the parts of an HTTP response."
  - "Read status, headers and body correctly."
  - "Handle non-JSON and error responses."
prerequisites: [c01-t096]
related: [c01-t098]
glossary:
  - term: "HTTP response"
    definition: "The message a server returns containing a status line, headers and an optional body."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is an HTTP Response?**

## Technical Definition

An **HTTP response** is the server's reply. It contains a **status line** (HTTP version, **status code**, reason phrase), **headers** (`Content-Type`, `Content-Length`, `Cache-Control`, `Set-Cookie`, `Retry-After`, `Location`), a blank line and an optional **body** (JSON, HTML, file bytes).

## Simple Explanation

The response is the reply letter: a stamp saying success or failure (status), notes about the content (headers), and the content itself (body).

## Why It Matters

Robust pipelines check the **status code before parsing**, read `Content-Type`, respect `Retry-After` on 429/503, and follow `next` links or headers for pagination. Blindly calling `.json()` on an HTML error page is a common crash.

## How It Works Internally

1. The server sets the status code based on the outcome.
2. It adds headers describing the body and caching.
3. The body is serialized (JSON) and possibly compressed (`Content-Encoding: gzip`).
4. The client reads status → headers → body, decompressing and decoding with the charset.

## Visual Explanation

![Parts of a response](images/courses/c01/http-request-response.svg "Parts of a response")

## Practical Implementation

Try it yourself:

```python
import json

responses = [
    (200, {"Content-Type": "application/json"}, '{"items": [1, 2], "next": "/orders?page=2"}'),
    (429, {"Retry-After": "30", "Content-Type": "application/json"}, '{"error": "too many requests"}'),
    (502, {"Content-Type": "text/html"}, "<html>Bad Gateway</html>"),
]

for status, headers, body in responses:
    if status == 200 and headers["Content-Type"].startswith("application/json"):
        data = json.loads(body)
        print(status, "items:", data["items"], "| next page:", data["next"])
    elif status == 429:
        print(status, "throttled -> wait", headers["Retry-After"], "seconds and retry")
    else:
        print(status, "server/proxy error, body is", headers["Content-Type"], "-> retry later, do not parse as JSON")
```

## Expected Output

```output
200 items: [1, 2] | next page: /orders?page=2
429 throttled -> wait 30 seconds and retry
502 server/proxy error, body is text/html -> retry later, do not parse as JSON
```

## Comparisons

| Header | Purpose |
|---|---|
| `Content-Type` | Format of body (`application/json; charset=utf-8`) |
| `Cache-Control` / `ETag` | Caching rules / version |
| `Location` | URL of created/redirected resource |
| `Retry-After` | When to retry (429/503) |
| `Set-Cookie` | Store session cookie |

## Common Mistakes

- Parsing before checking status.
- Ignoring `Retry-After` and hammering the API.
- Assuming every response has a body (204 has none).

## Interview Questions

### Q: What are the parts of an HTTP response?
> level: Basic | type: Definition | exp: Fresher

Status line (version, status code, reason), headers, a blank line, and an optional body.

### Q: What is the significance of Content-Type in a response?
> level: Basic | type: Conceptual | exp: Fresher

It tells the client how to interpret the body (JSON, HTML, CSV, binary) and its character set, so the client parses it correctly.

### Q: How should a pipeline handle a 429 response?
> level: Intermediate | type: Production engineering | exp: 1–2 years

Respect the `Retry-After` header (or use exponential backoff with jitter), retry a limited number of times, reduce concurrency, and log/alert if throttling persists.

## Practice

1. Run `curl -I https://example.com` and read the response headers.
2. Extend the code to follow the `next` link until it is missing.

## Summary

- Response = **status + headers + body**.
- Check status and Content-Type before parsing.
- Respect Retry-After.
