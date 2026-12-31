---
id: c01-t088
title: "What is a Web Server?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [web, web-server]
objectives:
  - "Define a web server."
  - "Explain what it does with requests."
  - "Run a simple web server."
prerequisites: [c01-t087]
related: [c01-t089]
glossary:
  - term: "Web server"
    definition: "Software (and the machine running it) that accepts HTTP requests and returns responses such as files or proxied content."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Web Server?**

## Technical Definition

A **web server** is software — and by extension the machine running it — that **listens for HTTP(S) requests** and returns **responses**, typically **static files** (HTML, CSS, JS, images), and often acts as a **reverse proxy** that forwards dynamic requests to application servers. Popular web servers: **Nginx, Apache HTTP Server, Microsoft IIS**. It handles TLS, compression, caching headers and connection management.

## Simple Explanation

A web server is the counter clerk who hands out ready-made printed brochures instantly, and passes special requests to the back office (application server).

## Why It Matters

Web servers sit in front of APIs and dashboards you consume, and you may run simple ones to serve files or test locally. Error codes such as **502 Bad Gateway** and **504 Gateway Timeout** come from a web server/proxy that could not get a good answer from the app behind it.

## How It Works Internally

1. Listens on ports 80/443.
2. Parses the HTTP request (method, path, headers).
3. Maps the path to a file on disk (document root) or to a proxy rule.
4. Returns the file with the correct `Content-Type`, or forwards to an app server.
5. Logs the request (access log) with status and timing.

## Visual Explanation

![The web server tier](images/courses/c01/three-tier-web.svg "The web server tier")

## Practical Implementation

Try it yourself:

```python
import http.server, threading, urllib.request, os
from pathlib import Path

root = Path("www"); root.mkdir(exist_ok=True)
(root / "index.html").write_text("<h1>Hello from the web server</h1>")
os.chdir(root)

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Quiet)
threading.Thread(target=srv.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{srv.server_address[1]}"

with urllib.request.urlopen(base + "/") as r:
    print(r.status, r.headers["Content-Type"], r.read().decode())
try:
    urllib.request.urlopen(base + "/missing.html")
except urllib.error.HTTPError as e:
    print(e.code, "for a file that does not exist")
srv.shutdown()
```

## Expected Output

```output
200 text/html <h1>Hello from the web server</h1>
404 for a file that does not exist
```

The same idea runs on any machine with `python -m http.server 8000` — handy to serve local files for testing.

## Comparisons

| Web server | Application server |
|---|---|
| Serves static content, TLS, proxy | Runs business logic code |
| Nginx, Apache, IIS | Gunicorn/Uvicorn, Tomcat, Kestrel |
| Very fast for files | Talks to databases and services |

## Common Mistakes

- Serving the whole project folder (including `.env`/`.git`) as document root.
- Ignoring 502/504 — usually the app behind is down or slow.
- No HTTPS on public web servers.

## Interview Questions

### Q: What is a web server?
> level: Basic | type: Definition | exp: Fresher

Software that accepts HTTP(S) requests and returns responses — mainly static files — and often forwards dynamic requests to application servers. Examples: Nginx, Apache, IIS.

### Q: What do 502 and 504 errors mean?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

Both come from a gateway/proxy. 502 Bad Gateway: it got an invalid response or connection failure from the upstream app server. 504 Gateway Timeout: the upstream did not respond in time.

### Q: Why put Nginx in front of a Python app?
> level: Intermediate | type: Architecture | exp: 1–2 years

Nginx efficiently serves static files, terminates TLS, handles many slow client connections, compresses, caches and load-balances, while the Python app server focuses on business logic.

## Practice

1. Run `python -m http.server 8000` in a folder and open it in a browser.
2. Read an Nginx access log line and identify the status code.

## Summary

- Web server = **HTTP front door**: files, TLS, proxying.
- Nginx, Apache, IIS.
- 502/504 point to the app behind it.
