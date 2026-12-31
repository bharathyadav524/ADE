---
id: c01-t081
title: "What is SSL/TLS?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, tls, security]
objectives:
  - "Define SSL/TLS and certificates."
  - "Explain the TLS handshake."
  - "Understand certificate chains and CAs."
prerequisites: [c01-t080]
related: [c01-t082]
glossary:
  - term: "TLS"
    definition: "Transport Layer Security: the cryptographic protocol (successor to SSL) that secures data in transit."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is SSL/TLS?**

## Technical Definition

**TLS (Transport Layer Security)** is the cryptographic protocol that secures communication over a network; **SSL** is its obsolete predecessor, though the name "SSL" is still used informally. TLS uses **asymmetric cryptography** and **X.509 certificates** issued by **Certificate Authorities (CAs)** to authenticate the server and agree on a key, then **symmetric encryption** (e.g. AES-GCM) for fast bulk data. Current versions are **TLS 1.2 and 1.3**; SSL 2/3 and TLS 1.0/1.1 are deprecated.

## Simple Explanation

TLS is a secret handshake: the server shows an ID card signed by a trusted authority, both sides secretly agree on a key that nobody listening can learn, then they talk in code.

## Why It Matters

TLS secures HTTPS, database connections (`Encrypt=True` in SQL connection strings), Kafka, SMTP and more. Data engineers manage certificates in Key Vault, configure minimum TLS versions on storage accounts and troubleshoot handshake failures.

## How It Works Internally

1. **ClientHello** — supported versions and cipher suites.
2. **ServerHello + certificate** — the server's public key signed by a CA.
3. The client validates the **chain**: server cert → intermediate CA → trusted root CA, plus dates and host name.
4. **Key exchange** (ECDHE) creates a shared secret; TLS 1.3 completes this in one round trip.
5. Both sides switch to symmetric encryption with the session keys.

## Visual Explanation

![TLS handshake](images/courses/c01/tls-handshake.svg "TLS handshake")

## Practical Implementation

Try it yourself:

```python
import ssl, hashlib, hmac

ctx = ssl.create_default_context()
print("Trusted root CAs loaded:", ctx.cert_store_stats()["x509_ca"] > 0)
print("Allowed versions:", ctx.minimum_version.name, "and newer")

key = b"session-key-agreed-in-handshake"
msg = b"amount=500"
tag = hmac.new(key, msg, hashlib.sha256).hexdigest()[:16]
tampered = hmac.new(key, b"amount=900", hashlib.sha256).hexdigest()[:16]
print("Integrity tag:", tag, "| tampered matches:", tag == tampered)
```

## Expected Output

```output
Trusted root CAs loaded: True
Allowed versions: TLSv1_2 and newer
Integrity tag: fea84de442f2256b | tampered matches: False
```

The HMAC part shows the integrity idea TLS uses: with the shared key, any change to the message produces a different tag and is detected. (Whether CA certificates are found depends on the system trust store.)

## Comparisons

| SSL | TLS |
|---|---|
| Original Netscape protocol | Standardized successor |
| SSL 2.0/3.0 — insecure, disabled | TLS 1.2 / 1.3 — current |
| Name still used for "SSL certificates" | Certificates are the same X.509 type |

## Common Mistakes

- Letting certificates expire — set alerts or use auto-renewal (Key Vault, Let's Encrypt).
- Missing intermediate certificate on the server, so some clients fail.
- Allowing TLS 1.0/1.1 for "compatibility".

## Interview Questions

### Q: What is SSL/TLS?
> level: Basic | type: Definition | exp: Fresher

Cryptographic protocols that secure data in transit with encryption, integrity and authentication. TLS is the modern successor to SSL; TLS 1.2/1.3 are used today.

### Q: Explain the TLS handshake.
> level: Intermediate | type: Internal working | exp: 1–2 years

The client sends supported versions and ciphers; the server replies with its choice and certificate; the client validates the certificate chain and host name; both perform a key exchange (ECDHE) to derive session keys; then encrypted application data flows using symmetric encryption.

### Q: Why does TLS use both asymmetric and symmetric cryptography?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Asymmetric crypto (public/private keys) solves authentication and secure key agreement but is slow. Symmetric crypto (AES) is fast for bulk data. TLS uses asymmetric during the handshake and symmetric for the session.

## Practice

1. Check which TLS version your browser used for a website (DevTools → Security).
2. Find the minimum TLS setting on an Azure storage account.

## Summary

- TLS (formerly SSL) = **encryption + integrity + authentication**.
- Certificates signed by CAs prove identity.
- Use TLS 1.2+; watch expiry dates.
