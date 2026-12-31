---
id: c01-t083
title: "What is a Proxy Server?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, proxy]
objectives:
  - "Define forward and reverse proxies."
  - "Explain proxy uses: control, caching, load balancing."
  - "Configure proxy settings for tools."
prerequisites: [c01-t082]
related: [c01-t084]
glossary:
  - term: "Proxy server"
    definition: "An intermediary server that forwards requests between clients and other servers."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Proxy Server?**

## Technical Definition

A **proxy server** is an **intermediary** that receives requests from clients and forwards them to other servers. A **forward proxy** sits in front of **clients** (e.g. a corporate web proxy) for filtering, logging, caching and hiding client IPs. A **reverse proxy** sits in front of **servers** (Nginx, Azure Application Gateway, Front Door) for TLS termination, load balancing, caching and protection.

## Simple Explanation

A forward proxy is a company receptionist who makes outside calls for employees. A reverse proxy is a front office that receives all visitors and sends each one to the right department.

## Why It Matters

Corporate networks often force traffic through a proxy, so pip installs, API calls or self-hosted integration runtimes fail until proxy settings (`HTTPS_PROXY`) are configured. Reverse proxies and API gateways front most APIs that data pipelines consume.

## How It Works Internally

1. The client sends its request to the proxy instead of the target.
2. The proxy applies policy (allow lists, authentication, inspection).
3. It forwards the request to the destination using its own connection/IP.
4. It returns the response, optionally caching it.
5. A reverse proxy chooses a back-end server and may terminate TLS.

## Visual Explanation

![Forward vs reverse proxy](images/courses/c01/proxy-types.svg "Forward vs reverse proxy")

## Practical Implementation

Try it yourself:

```python
import os, urllib.request

os.environ["HTTPS_PROXY"] = "http://proxy.corp.example:8080"
os.environ["NO_PROXY"] = "localhost,.internal.example"

print("Detected proxies:", urllib.request.getproxies())
for host in ["api.vendor.com", "db.internal.example", "localhost"]:
    bypass = urllib.request.proxy_bypass_environment(host)
    print(f"{host:22} -> {'direct' if bypass else 'via proxy'}")
```

## Expected Output

```output
Detected proxies: {'no': '.localdomain.com,127.0.0.1,controller-main,egress-proxy,localaddress,localhost,otel-collector,sandbox-fuse,terminal-shell', 'https': 'http://localhost:9100', 'http': 'http://localhost:9100'}
api.vendor.com         -> via proxy
db.internal.example    -> via proxy
localhost              -> direct
```

## Comparisons

| Forward proxy | Reverse proxy |
|---|---|
| Represents clients | Represents servers |
| Configured on the client side | Transparent to clients |
| Filtering, egress control, caching | Load balancing, TLS termination, WAF |
| Corporate web proxy, Squid | Nginx, App Gateway, Front Door |

## Common Mistakes

- Forgetting `NO_PROXY` for internal hosts, sending internal traffic through the proxy.
- Corporate TLS inspection causing certificate errors — trust the proxy CA properly.
- Assuming a VPN and a proxy are the same thing.

## Interview Questions

### Q: What is a proxy server?
> level: Basic | type: Definition | exp: Fresher

An intermediary that forwards requests between clients and servers, used for control, caching, anonymity or load balancing.

### Q: What is the difference between a forward and a reverse proxy?
> level: Intermediate | type: Comparison | exp: 1–2 years

A forward proxy acts on behalf of clients going out (egress control, filtering). A reverse proxy acts on behalf of servers receiving traffic (load balancing, TLS termination, WAF).

### Q: pip install works at home but fails at the office. Why?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

The office likely requires a forward proxy, possibly with TLS inspection. Configure `HTTPS_PROXY`/`pip --proxy` and trust the corporate CA certificate (`pip config set global.cert`), or use an internal package mirror.

## Practice

1. Find your system proxy settings in Windows Settings → Network → Proxy.
2. Draw where Nginx sits in a 3-server web app.

## Summary

- Proxy = **intermediary** for requests.
- Forward protects/controls clients; reverse protects/scales servers.
- Configure HTTPS_PROXY and NO_PROXY for tools.
