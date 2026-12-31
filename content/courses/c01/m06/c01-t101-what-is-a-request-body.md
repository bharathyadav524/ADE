---
id: c01-t101
title: "What is a Request Body?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [web, http, body]
objectives:
  - "Define a request body."
  - "Know body formats and Content-Type."
  - "Send and validate JSON bodies."
prerequisites: [c01-t100]
related: [c01-t102]
glossary:
  - term: "Request body"
    definition: "The data payload sent after the headers in a request, typically for POST, PUT or PATCH."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Request Body?**

## Technical Definition

A **request body** is the **data payload** sent after the headers, mainly with **POST, PUT and PATCH**. Its format is declared by `Content-Type`: `application/json` (most APIs), `application/x-www-form-urlencoded` (HTML forms, OAuth token requests), `multipart/form-data` (file uploads), `text/csv` or binary (`application/octet-stream`). `Content-Length` (or chunked encoding) tells the server how many bytes to read.

## Simple Explanation

Headers are the envelope; the body is the actual letter or parcel inside — the order details, the new customer record, the uploaded file.

## Why It Matters

Writing data to APIs (creating tickets, posting results, uploading files) and requesting OAuth tokens require correctly formatted bodies. Many Azure REST operations (create pipeline run with parameters) take JSON bodies.

## How It Works Internally

1. The client serializes data to bytes (JSON, form encoding).
2. It sets `Content-Type` and `Content-Length`.
3. The server reads exactly that many bytes and parses based on the type.
4. The server validates required fields and types, returning 400/422 for invalid bodies.

## Visual Explanation

![The body follows the headers](images/courses/c01/http-request-response.svg "The body follows the headers")

## Practical Implementation

Try it yourself:

```python
import json
from urllib.parse import urlencode

order = {"customer_id": 42, "items": [{"sku": "PEN", "qty": 2}], "amount": 120.5}
json_body = json.dumps(order).encode("utf-8")
print("JSON body:", json_body.decode(), "| bytes:", len(json_body))

token_form = urlencode({"grant_type": "client_credentials", "client_id": "app-123",
                        "scope": "https://graph.microsoft.com/.default"})
print("Form body:", token_form)

def validate(body):
    data = json.loads(body)
    missing = [f for f in ("customer_id", "items") if f not in data]
    return (422, f"missing {missing}") if missing else (201, "accepted")

print(validate(json_body))
print(validate(b'{"amount": 10}'))
```

## Expected Output

```output
JSON body: {"customer_id": 42, "items": [{"sku": "PEN", "qty": 2}], "amount": 120.5} | bytes: 73
Form body: grant_type=client_credentials&client_id=app-123&scope=https%3A%2F%2Fgraph.microsoft.com%2F.default
(201, 'accepted')
(422, "missing ['customer_id', 'items']")
```

## Comparisons

| Content-Type | Use |
|---|---|
| `application/json` | Most REST APIs |
| `application/x-www-form-urlencoded` | HTML forms, OAuth token endpoint |
| `multipart/form-data` | File uploads with fields |
| `application/octet-stream` | Raw binary |

## Common Mistakes

- Sending a Python dict string (`str(dict)`) instead of JSON (single quotes are invalid JSON).
- Wrong Content-Type for the token endpoint (needs form encoding).
- Huge bodies exceeding API limits — use batching or upload URLs.

## Interview Questions

### Q: What is a request body?
> level: Basic | type: Definition | exp: Fresher

The data payload after the headers, used mainly with POST, PUT and PATCH, with its format declared by Content-Type.

### Q: Which methods usually have a request body?
> level: Basic | type: Conceptual | exp: Fresher

POST, PUT and PATCH. GET and DELETE normally do not.

### Q: How do you request an OAuth token from Microsoft Entra ID in a pipeline?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

POST to the tenant token endpoint with a form-encoded body containing grant_type=client_credentials, client_id, client_secret (from Key Vault) and scope; read access_token from the JSON response. Better: use managed identity where supported.

## Practice

1. Create a JSON body for a new lesson record.
2. Build a multipart upload with `requests` (read docs) — describe its parts.

## Summary

- Body = **payload data**.
- Content-Type tells the server how to parse it.
- Validate bodies; send proper JSON.
