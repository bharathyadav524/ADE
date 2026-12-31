---
id: c01-t105
title: "How Does a REST API Work End to End?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [web, api, rest, integration]
objectives:
  - "Trace a REST call from client to database and back."
  - "Implement a mini REST service and client."
  - "Troubleshoot each stage."
prerequisites: [c01-t104]
related: [c01-t106]
glossary:
  - term: "End-to-end API flow"
    definition: "The complete path of an API call: client, network, gateway, authentication, logic, data store and response handling."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**How Does a REST API Work End to End?**

## Technical Definition

A REST API works end to end as follows: the **client** builds a request (method, endpoint, headers with token, body) → the request travels via **DNS, TCP and TLS** → an **API gateway / load balancer** applies routing, rate limits and security → the **API handler** authenticates and authorizes the caller and validates input → **business logic** runs and queries the **database** → the server builds a **response** (status, headers, JSON) → the client checks the status, parses the body and handles **pagination, retries and errors**.

## Simple Explanation

Ordering food on an app: you choose items (request), the app sends it to the restaurant (network), the restaurant checks your payment (auth), cooks (logic + stock), and you get a delivery status and the food (response).

## Why It Matters

This is how ingestion from SaaS and internal APIs works. Understanding every stage lets you build robust extractors (auth, paging, incremental filters, retries) and explain failures precisely in interviews.

## How It Works Internally

1. Client obtains a token and builds the request.
2. Network: DNS → TCP → TLS to the API host.
3. Gateway: route, throttle (429), WAF.
4. Handler: authenticate (401), authorize (403), validate (400/422).
5. Logic and database query; errors here → 500.
6. Response with status, JSON and pagination info.
7. Client loops through pages and writes data to storage.

## Visual Explanation

![A REST call end to end](images/courses/c01/rest-end-to-end.svg "A REST call end to end")

## Practical Implementation

Try it yourself:

```python
import http.server, threading, json, urllib.request, urllib.error
from urllib.parse import urlparse, parse_qs

ORDERS = [{"id": i, "amount": i * 100} for i in range(1, 8)]
TOKEN = "secret-token"

class Api(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        if self.headers.get("Authorization") != f"Bearer {TOKEN}":
            return self.reply(401, {"error": "invalid token"})
        q = parse_qs(urlparse(self.path).query)
        page, size = int(q.get("page", [1])[0]), 3
        items = ORDERS[(page - 1) * size: page * size]
        nxt = page + 1 if page * size < len(ORDERS) else None
        self.reply(200, {"items": items, "next_page": nxt})
    def reply(self, code, body):
        data = json.dumps(body).encode()
        self.send_response(code); self.send_header("Content-Type", "application/json"); self.end_headers()
        self.wfile.write(data)
    def log_message(self, *a): pass

srv = http.server.HTTPServer(("127.0.0.1", 0), Api)
threading.Thread(target=srv.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{srv.server_address[1]}/v1/orders"

def call(url, token):
    req = urllib.request.Request(url, headers={"Authorization": f"Bearer {token}"})
    with urllib.request.urlopen(req) as r:
        return json.load(r)

try:
    call(base, "wrong")
except urllib.error.HTTPError as e:
    print("Bad token ->", e.code)

page, total = 1, []
while page:
    body = call(f"{base}?page={page}", TOKEN)
    total += body["items"]; print("page", page, "->", [o["id"] for o in body["items"]])
    page = body["next_page"]
print("Loaded", len(total), "orders, sum =", sum(o["amount"] for o in total))
srv.shutdown()
```

## Expected Output

```output
Bad token -> 401
page 1 -> [1, 2, 3]
page 2 -> [4, 5, 6]
page 3 -> [7]
Loaded 7 orders, sum = 2800
```

## Comparisons

| Stage | Failure signal | Fix |
|---|---|---|
| DNS / network | Name not resolved, timeout | DNS, firewall, private endpoint |
| TLS | Certificate error | Trust chain, host name |
| Gateway | 429, 502, 504 | Backoff, check back end |
| Auth | 401 / 403 | Refresh token / grant role |
| Validation | 400 / 422 | Fix request |
| Server | 500 | Provider logs, retry |

## Common Mistakes

- Loading only page 1 and missing data.
- No retry/backoff — one transient error fails the whole load.
- Not storing a watermark, so every run re-extracts everything.

## Interview Questions

### Q: How does a REST API work end to end?
> level: Intermediate | type: Internal working | exp: Fresher

The client sends an HTTP request with method, URL, headers and token; it goes through DNS, TCP, TLS and a gateway; the server authenticates, authorizes and validates, runs logic and database queries, and returns a status code with JSON; the client checks the status, parses and handles pagination and errors.

### Q: How do you design a reliable API extraction pipeline?
> level: Advanced | type: Architecture | exp: 3–4 years

Use managed identity/Key Vault for auth with token caching, incremental filters (modified since watermark), pagination loops, retries with exponential backoff for 429/5xx, rate-limit awareness, schema validation, raw JSON landing in the lake, idempotent writes, logging of request IDs and alerting.

### Q: What pagination styles do APIs use?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Page number/size (`?page=2`), offset/limit, cursor/continuation token (`next` token or link in the body or `Link` header), and time-based windows. Cursor-based is most reliable for changing data.

## Practice

1. Change page size to 2 and verify the total stays the same.
2. Add a retry when the server returns 503.

## Summary

- Client → network → gateway → auth → logic → DB → response.
- Each stage has its own error signals.
- Production extraction = auth + paging + retries + incremental.
