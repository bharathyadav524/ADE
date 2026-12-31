---
id: c01-t080
title: "What is HTTPS?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, https, security]
objectives:
  - "Define HTTPS."
  - "Explain what HTTPS protects and what it does not."
  - "Inspect a TLS-protected URL safely."
prerequisites: [c01-t079]
related: [c01-t081]
glossary:
  - term: "HTTPS"
    definition: "HTTP over TLS: HTTP traffic encrypted and authenticated with TLS, usually on port 443."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is HTTPS?**

## Technical Definition

**HTTPS** is **HTTP sent over an encrypted TLS connection**, normally on **port 443**. It provides **confidentiality** (data is encrypted), **integrity** (tampering is detected) and **server authentication** (a certificate proves the site is who it claims). Everything inside HTTP — path, headers, cookies, body — is encrypted; the destination IP and, usually, the server name (SNI) remain visible.

## Simple Explanation

HTTP is a postcard anyone on the way can read. HTTPS puts the same letter into a locked box that only the real receiver can open, and the box has an ID card proving who the receiver is.

## Why It Matters

All API calls carrying tokens or data must use HTTPS. Azure services enforce it ("secure transfer required" on storage). Data engineers meet certificate problems: self-signed certificates on internal APIs, expired certificates, and corporate proxies that inspect TLS.

## How It Works Internally

1. The client connects to port 443 and performs a TLS handshake.
2. The server presents a certificate; the client checks its chain, validity dates and host name.
3. Both sides derive a shared session key.
4. HTTP requests and responses are encrypted with that key.

## Visual Explanation

![HTTPS = HTTP inside TLS](images/courses/c01/tls-handshake.svg "HTTPS = HTTP inside TLS")

## Practical Implementation

Try it yourself:

```python
import ssl
from urllib.parse import urlparse

ctx = ssl.create_default_context()
print("Verifies certificates:", ctx.verify_mode == ssl.CERT_REQUIRED)
print("Checks host name:", ctx.check_hostname)
print("Minimum TLS version:", ctx.minimum_version.name)

for url in ["http://api.example.com/data", "https://api.example.com/data"]:
    u = urlparse(url)
    port = u.port or (443 if u.scheme == "https" else 80)
    print(url, "-> port", port, "| encrypted:", u.scheme == "https")
```

## Expected Output

```output
Verifies certificates: True
Checks host name: True
Minimum TLS version: TLSv1_2
http://api.example.com/data -> port 80 | encrypted: False
https://api.example.com/data -> port 443 | encrypted: True
```

Python's default context verifies certificates and host names. Never disable these checks (`verify=False`) in production code.

## Comparisons

| HTTP | HTTPS |
|---|---|
| Plain text | Encrypted with TLS |
| Port 80 | Port 443 |
| No server identity proof | Certificate authenticates server |
| Data can be read/changed in transit | Confidentiality and integrity |

## Common Mistakes

- Using `verify=False` to "fix" certificate errors — it disables protection.
- Thinking HTTPS means the website is trustworthy — it only proves the domain and encrypts traffic.
- Mixed content: HTTPS pages loading HTTP scripts.

## Interview Questions

### Q: What is HTTPS?
> level: Basic | type: Definition | exp: Fresher

HTTP over TLS: HTTP traffic encrypted and authenticated with TLS, usually on port 443.

### Q: What does HTTPS protect and what can an observer still see?
> level: Intermediate | type: Conceptual | exp: 1–2 years

It protects the contents — URL path, query, headers, cookies and body — from reading and tampering, and authenticates the server. An observer can still see the IP addresses, timing and size of traffic, and usually the host name via SNI and DNS.

### Q: An API call fails with "certificate verify failed". How do you fix it properly?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

Find why: expired cert, wrong host name, self-signed or internal CA, or a corporate TLS-inspecting proxy. Fix by renewing the cert, using the right host name, or adding the internal/proxy CA to the trusted CA bundle (e.g., `REQUESTS_CA_BUNDLE`), not by disabling verification.

## Practice

1. Click the padlock in your browser and read the certificate issuer and expiry.
2. List three Azure services that enforce HTTPS.

## Summary

- HTTPS = **HTTP + TLS**, port 443.
- Encryption, integrity, server authentication.
- Never disable certificate verification.
