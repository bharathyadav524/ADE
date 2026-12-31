---
id: c01-t085
title: "How Does a Browser Communicate With a Server?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, http, web]
objectives:
  - "Describe end-to-end what happens when a URL is opened."
  - "Connect DNS, TCP, TLS and HTTP."
  - "Use this flow to troubleshoot."
prerequisites: [c01-t084]
related: [c01-t086]
glossary:
  - term: "Request lifecycle"
    definition: "The ordered steps from typing a URL to rendering a page: DNS, TCP, TLS, HTTP request, server processing, response and rendering."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**How Does a Browser Communicate With a Server?**

## Technical Definition

When a browser communicates with a server it performs an ordered sequence: **parse the URL → resolve the host with DNS → open a TCP connection (or QUIC) → perform a TLS handshake for HTTPS → send an HTTP request → server processes and returns an HTTP response → browser parses and renders the content**, fetching extra resources (CSS, JS, images, API data) with more requests. Caches and connection reuse skip some steps.

## Simple Explanation

Like visiting an office: look up the address (DNS), travel and reach the gate (TCP), show ID and agree on a private language (TLS), ask your question (request), get the answer (response), then read and use it (render).

## Why It Matters

This is the most famous systems interview question ("what happens when you type a URL?"). It is also the mental checklist for troubleshooting any API call from a pipeline: name resolution → network path → TLS → authentication → application error.

## How It Works Internally

1. **URL parsing** — scheme `https`, host, port 443, path and query.
2. **DNS** — browser/OS cache, then resolver → IP address.
3. **TCP handshake** to IP:443 (or QUIC for HTTP/3).
4. **TLS handshake** — certificate verification and key agreement.
5. **HTTP request** — method, path, headers (cookies, auth).
6. **Server side** — load balancer/reverse proxy → app server → database → response.
7. **Rendering** — parse HTML, build DOM, load CSS/JS, call APIs, paint.

## Visual Explanation

![End-to-end flow from URL to page](images/courses/c01/browser-server-flow.svg "End-to-end flow from URL to page")

## Practical Implementation

Try it yourself:

```python
import http.server, threading, urllib.request, socket, time

class Page(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200); self.send_header("Content-Type", "text/html"); self.end_headers()
        self.wfile.write(b"<h1>ADE Dashboard</h1>")
    def log_message(self, *a): pass

srv = http.server.HTTPServer(("127.0.0.1", 0), Page)
threading.Thread(target=srv.serve_forever, daemon=True).start()
host, port = srv.server_address

print("1 DNS:", "localhost ->", socket.gethostbyname("localhost"))
with socket.create_connection((host, port)):
    print("2 TCP: connected to port", "OK")
with urllib.request.urlopen(f"http://{host}:{port}/dashboard") as r:
    print("3 HTTP:", r.status, r.headers["Content-Type"])
    print("4 Body:", r.read().decode())
srv.shutdown()
```

## Expected Output

```output
1 DNS: localhost -> 127.0.0.1
2 TCP: connected to port OK
3 HTTP: 200 text/html
4 Body: <h1>ADE Dashboard</h1>
```

A local server keeps the example offline; a real HTTPS site adds a TLS handshake between steps 2 and 3.

## Comparisons

| Symptom | Likely failing step |
|---|---|
| "Could not resolve host" | DNS |
| Timeout | Network path / firewall |
| Connection refused | Nothing listening on the port |
| Certificate error | TLS |
| 401 / 403 | Authentication / authorization |
| 500 / 502 / 503 | Server or proxy/back end |

## Common Mistakes

- Jumping to application debugging when the failure is DNS or firewall.
- Forgetting that browsers cache DNS, connections and responses — test in a clean session.
- Ignoring the extra requests a page triggers (APIs, scripts) when investigating slowness.

## Interview Questions

### Q: What happens when you type a URL into a browser and press Enter?
> level: Intermediate | type: Internal working | exp: Fresher

The browser parses the URL, resolves the host via DNS, opens a TCP connection to port 443, performs a TLS handshake, sends an HTTP GET with headers, the server (via load balancer, app server, database) returns a response with status, headers and HTML, and the browser parses and renders it, fetching CSS, JS and images with further requests.

### Q: How does a browser reuse work to make the second visit faster?
> level: Intermediate | type: Conceptual | exp: 1–2 years

DNS cache, HTTP keep-alive and connection pooling, TLS session resumption, and HTTP caching of static files (Cache-Control/ETag), plus service workers.

### Q: An API call from a pipeline fails intermittently. How do you troubleshoot it step by step?
> level: Advanced | type: Troubleshooting | exp: 3–4 years

Check logs for the exact error, then walk the flow: DNS resolution from the runtime host, network reachability/firewall (timeouts), TLS errors, auth tokens expiring (401), throttling (429) and server errors (5xx). Add retries with backoff for transient errors and alert on persistent ones.

## Practice

1. Open DevTools → Network, reload a site and find the DNS/connect/TLS timings.
2. Map each error in the comparison table to a real error you have seen.

## Summary

- URL → **DNS → TCP → TLS → HTTP → server → render**.
- Caching and keep-alive skip steps.
- Use the same flow to troubleshoot any API call.
