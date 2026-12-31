---
id: c01-t096
title: "What is an HTTP Request?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [web, http, request]
objectives:
  - "Describe the parts of an HTTP request."
  - "Build a request in code."
  - "Debug a malformed request."
prerequisites: [c01-t095]
related: [c01-t097]
glossary:
  - term: "HTTP request"
    definition: "A message a client sends to a server consisting of a method, target URL, headers and optional body."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is an HTTP Request?**

## Technical Definition

An **HTTP request** is the message a client sends to a server. It contains a **request line** (method, target path with query, HTTP version), **headers** (metadata such as `Host`, `Authorization`, `Content-Type`, `Accept`), a blank line, and an optional **body** (data for POST/PUT/PATCH, usually JSON or form data).

## Simple Explanation

A request is a filled-in form: what you want to do (method), where (URL), information about you and the form (headers), and the details (body).

## Why It Matters

Every API extraction is a series of requests. When an ADF Web activity or Python script fails with 400/401/415, the cause is usually in the request: wrong method, missing header, wrong content type, malformed JSON body.

## How It Works Internally

1. The client chooses the method and URL.
2. It adds headers: `Host` (required in HTTP/1.1), auth, content negotiation.
3. For a body, it serializes data (JSON) and sets `Content-Type` and `Content-Length`.
4. The request is sent over the TCP/TLS connection.
5. The server parses the line, headers and body in that order.

## Visual Explanation

![Parts of a request](images/courses/c01/http-request-response.svg "Parts of a request")

## Practical Implementation

Try it yourself:

```python
import json, urllib.request

body = json.dumps({"city": "Hyderabad", "amount": 500}).encode()
req = urllib.request.Request(
    "https://api.shop.example/v1/orders?notify=true",
    data=body, method="POST",
    headers={"Content-Type": "application/json", "Accept": "application/json",
             "Authorization": "Bearer <token>"})

print(req.get_method(), req.selector, "HTTP/1.1")
print("Host:", req.host)
for k, v in req.header_items():
    print(f"{k}: {v}")
print()
print(req.data.decode())
```

## Expected Output

```output
POST /v1/orders?notify=true HTTP/1.1
Host: api.shop.example
Content-type: application/json
Accept: application/json
Authorization: Bearer <token>

{"city": "Hyderabad", "amount": 500}
```

The request is built but not sent (the host is fictional). This is exactly the text structure that goes over the wire.

## Comparisons

| Part | Example |
|---|---|
| Method | `POST` |
| Target | `/v1/orders?notify=true` |
| Headers | `Content-Type: application/json` |
| Body | `{"city": "Hyderabad", "amount": 500}` |

## Common Mistakes

- Sending JSON without `Content-Type: application/json` → 415 Unsupported Media Type.
- Putting sensitive data in the URL query (it appears in logs).
- Sending a body with GET — many servers ignore it.

## Interview Questions

### Q: What are the parts of an HTTP request?
> level: Basic | type: Definition | exp: Fresher

Request line (method, path, version), headers, a blank line, and an optional body.

### Q: Why should secrets not go into query parameters?
> level: Intermediate | type: Production engineering | exp: 1–2 years

URLs are logged by servers, proxies and browsers and stored in history. Put tokens in the `Authorization` header and sensitive data in the body over HTTPS.

### Q: An API returns 400 Bad Request for your POST. How do you debug?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

Read the error body, validate the JSON (types, required fields), confirm `Content-Type`, compare with the API docs/sample request, and reproduce with a tool such as Postman or curl with verbose output.

## Practice

1. Create a GET request with a custom `X-Request-Id` header.
2. Use `curl -v` on any public URL and identify the request lines.

## Summary

- Request = **method + URL + headers + body**.
- Set Content-Type for bodies.
- Keep secrets out of URLs.
