---
id: c01-t100
title: "What are Request Headers?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [web, http, headers]
objectives:
  - "Define request headers."
  - "Know the most important headers."
  - "Set headers in code."
prerequisites: [c01-t099]
related: [c01-t101]
glossary:
  - term: "Request header"
    definition: "A key–value pair sent with an HTTP request that provides metadata such as authentication, format or client information."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What are Request Headers?**

## Technical Definition

**Request headers** are **key–value pairs** sent after the request line that provide **metadata** about the request and the client. Important ones: `Host`, `Authorization` (credentials/token), `Content-Type` (format of the body), `Accept` (format wanted back), `User-Agent`, `Accept-Encoding` (gzip), `If-None-Match` (conditional requests), `Cookie`, and custom headers such as `X-Request-Id` or `Ocp-Apim-Subscription-Key`. Header names are case-insensitive.

## Simple Explanation

Headers are the envelope details: who is sending, what language they speak, what format is inside — while the body is the letter.

## Why It Matters

Most API authentication happens in headers (bearer tokens, API keys). Many APIs also require version headers or subscription keys. In ADF REST datasets you set "additional headers"; in Python you pass `headers={...}`.

## How It Works Internally

1. Client builds headers alongside the request.
2. Proxies and gateways may read or add headers (`X-Forwarded-For`).
3. The server uses them for authentication, content negotiation, caching and logging.
4. Headers are sent before the body; large or many headers can exceed server limits.

## Visual Explanation

![Headers carry request metadata](images/courses/c01/http-request-response.svg "Headers carry request metadata")

## Practical Implementation

Try it yourself:

```python
import urllib.request

req = urllib.request.Request("https://api.vendor.example/v2/items")
req.add_header("Authorization", "Bearer eyJhbGciOi...")
req.add_header("Accept", "application/json")
req.add_header("Accept-Encoding", "gzip")
req.add_header("X-Request-Id", "run-2026-12-31-0001")
req.add_header("User-Agent", "ade-ingestion/1.0")

for name, value in sorted(req.header_items()):
    shown = value[:12] + "..." if name == "Authorization" else value
    print(f"{name}: {shown}")
print("Case-insensitive lookup:", req.get_header("X-request-id"))
```

## Expected Output

```output
Accept: application/json
Accept-encoding: gzip
Authorization: Bearer eyJhb...
User-agent: ade-ingestion/1.0
X-request-id: run-2026-12-31-0001
Case-insensitive lookup: run-2026-12-31-0001
```

Note the token is masked when printed — never log full credentials. (urllib normalizes header name capitalization.)

## Comparisons

| Header | Direction | Example |
|---|---|---|
| `Authorization` | Request | `Bearer eyJ...` |
| `Content-Type` | Both | `application/json` |
| `Accept` | Request | `application/json` |
| `Set-Cookie` | Response | `session=abc; Secure; HttpOnly` |
| `Retry-After` | Response | `30` |

## Common Mistakes

- Logging Authorization headers in plain text.
- Forgetting required API version or subscription-key headers.
- Wrong `Accept`, receiving XML instead of JSON.

## Interview Questions

### Q: What are request headers?
> level: Basic | type: Definition | exp: Fresher

Key–value metadata sent with an HTTP request, such as Authorization, Content-Type, Accept and User-Agent.

### Q: What is the difference between Content-Type and Accept?
> level: Basic | type: Comparison | exp: Fresher

Content-Type describes the format of the body being sent. Accept tells the server which response format the client wants.

### Q: Why add a correlation/request ID header?
> level: Intermediate | type: Production engineering | exp: 1–2 years

It lets you trace one request across client logs, gateways and server logs, making troubleshooting of distributed failures much faster. Many Azure APIs return `x-ms-request-id` for the same purpose.

## Practice

1. Inspect request headers in DevTools for this portal.
2. Add an `If-None-Match` header and explain 304 responses.

## Summary

- Headers = **request metadata**.
- Auth, Content-Type, Accept are essential.
- Mask secrets in logs.
