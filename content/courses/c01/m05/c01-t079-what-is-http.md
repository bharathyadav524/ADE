---
id: c01-t079
title: "What is HTTP?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, http, web]
objectives:
  - "Define HTTP and its message structure."
  - "Explain statelessness and HTTP versions."
  - "Make an HTTP request in code."
prerequisites: [c01-t078]
related: [c01-t080]
glossary:
  - term: "HTTP"
    definition: "HyperText Transfer Protocol: the application-layer request–response protocol used by the Web and REST APIs."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is HTTP?**

## Technical Definition

**HTTP (HyperText Transfer Protocol)** is an **application-layer, request–response protocol** for transferring web content and API data. A client sends a **request** (method, URL path, headers, optional body); a server returns a **response** (status code, headers, optional body). HTTP is **stateless** — each request is independent; state is added with cookies or tokens. Versions: HTTP/1.1 (text, TCP), HTTP/2 (binary, multiplexed, TCP), HTTP/3 (QUIC over UDP). Default port **80**.

## Simple Explanation

HTTP is the conversation format between browser and server: "GET me this page" → "200 OK, here it is". Every request is a fresh conversation; the server does not remember you unless you show a cookie or token.

## Why It Matters

REST APIs, webhooks, ADF Web/REST activities, Databricks REST API, Azure Resource Manager — all HTTP. Data engineers read status codes, set headers, handle pagination and retries for HTTP-based sources daily.

## How It Works Internally

1. The client opens a TCP (or QUIC) connection to the server.
2. It sends a request: `GET /path HTTP/1.1`, headers such as `Host`, `Accept`, `Authorization`.
3. The server routes the request to a handler that builds a response.
4. The response returns a status line, headers (`Content-Type`) and body.
5. The connection may be kept alive for more requests.

## Visual Explanation

![Structure of HTTP messages](images/courses/c01/http-request-response.svg "Structure of HTTP messages")

## Practical Implementation

Try it yourself:

```python
import http.server, threading, http.client, json

class Api(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        body = json.dumps({"path": self.path, "orders": 2}).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers(); self.wfile.write(body)
    def log_message(self, *a): pass

srv = http.server.HTTPServer(("127.0.0.1", 0), Api)
threading.Thread(target=srv.serve_forever, daemon=True).start()

conn = http.client.HTTPConnection(*srv.server_address)
conn.request("GET", "/orders?city=HYD", headers={"Accept": "application/json"})
r = conn.getresponse()
print(r.status, r.reason, "|", r.getheader("Content-Type"))
print(json.loads(r.read()))
srv.shutdown()
```

## Expected Output

```output
200 OK | application/json
{'path': '/orders?city=HYD', 'orders': 2}
```

## Comparisons

| HTTP/1.1 | HTTP/2 | HTTP/3 |
|---|---|---|
| Text protocol | Binary frames | Binary frames |
| One request at a time per connection | Many streams multiplexed | Many streams, no head-of-line blocking |
| TCP | TCP | QUIC (UDP) |

## Common Mistakes

- Sending credentials over plain HTTP (port 80) — always HTTPS.
- Assuming the server remembers previous requests (HTTP is stateless).
- Ignoring `Content-Type` and parsing an HTML error page as JSON.

## Interview Questions

### Q: What is HTTP?
> level: Basic | type: Definition | exp: Fresher

An application-layer request–response protocol used to transfer web pages and API data between clients and servers.

### Q: What does it mean that HTTP is stateless?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Each request is independent; the server keeps no memory of earlier requests by default. Sessions are maintained with cookies, tokens or server-side session stores referenced by an ID.

### Q: What improvements did HTTP/2 and HTTP/3 bring?
> level: Advanced | type: Comparison | exp: 3–4 years

HTTP/2 uses binary framing, header compression and multiplexing many requests over one TCP connection. HTTP/3 runs over QUIC (UDP), avoiding TCP head-of-line blocking and enabling faster connection setup.

## Practice

1. Open browser DevTools → Network and inspect one request's headers.
2. Add a `do_POST` handler to the example server.

## Summary

- HTTP = **request → response**, stateless.
- Message = start line, headers, body.
- Foundation of the Web and REST APIs.
