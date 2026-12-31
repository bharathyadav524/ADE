---
id: c01-t104
title: "What is an API Token?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [security, api, token]
objectives:
  - "Define API tokens and their types."
  - "Read a JWT's claims."
  - "Handle token expiry and storage safely."
prerequisites: [c01-t103]
related: [c01-t105]
glossary:
  - term: "API token"
    definition: "A string issued to a client that proves its identity or permissions when calling an API."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is an API Token?**

## Technical Definition

An **API token** is a string presented with API requests — usually in the `Authorization: Bearer <token>` header — that proves the caller's identity and/or permissions without sending a password each time. Types: **API keys** (long-lived static secrets), **access tokens** (short-lived, often **JWTs** from OAuth 2.0 identity providers such as Microsoft Entra ID), and **refresh tokens** (used to get new access tokens). A JWT has three Base64URL parts: **header.payload.signature**.

## Simple Explanation

A token is like a cinema ticket: it shows you paid (authenticated), which screen and seat you may use (permissions), and it expires after the show.

## Why It Matters

Every API pipeline must obtain, cache, refresh and protect tokens. Typical incidents: tokens expiring mid-run (401 after an hour), tokens leaked in logs, and personal access tokens (Databricks PATs, GitHub PATs) left in code.

## How It Works Internally

1. Client authenticates to the identity provider (client credentials / managed identity).
2. The provider issues a signed access token with claims: issuer, audience, subject, scopes/roles, expiry (`exp`).
3. Client sends it in the `Authorization` header.
4. API verifies signature, audience and expiry, then authorizes based on claims.
5. Before expiry the client gets a new token.

## Visual Explanation

![Getting and using an access token](images/courses/c01/token-flow.svg "Getting and using an access token")

## Practical Implementation

Try it yourself:

```python
import base64, json, time

def b64(obj):
    return base64.urlsafe_b64encode(json.dumps(obj).encode()).rstrip(b"=").decode()

header = {"alg": "RS256", "typ": "JWT"}
payload = {"aud": "https://api.shop.example", "sub": "adf-pipeline", "roles": ["Orders.Read"],
           "exp": int(time.time()) + 3600}
token = f"{b64(header)}.{b64(payload)}.signature-from-identity-provider"

part = token.split(".")[1]
claims = json.loads(base64.urlsafe_b64decode(part + "=" * (-len(part) % 4)))
print("Parts:", len(token.split(".")))
print("Subject:", claims["sub"], "| Roles:", claims["roles"])
print("Expires in about", round((claims["exp"] - time.time()) / 60), "minutes")
print("Authorization:", "Bearer " + token[:20] + "...")
```

## Expected Output

```output
Parts: 3
Subject: adf-pipeline | Roles: ['Orders.Read']
Expires in about 60 minutes
Authorization: Bearer eyJhbGciOiAiUlMyNTYi...
```

The payload is only **encoded, not encrypted** — anyone holding the token can read the claims. The signature (from the identity provider) stops tampering.

## Comparisons

| API key | OAuth access token (JWT) |
|---|---|
| Static, long-lived | Short-lived (e.g. ~1 hour) |
| Identifies an app | Carries identity + scopes/roles |
| Rotate manually | Refreshed automatically |
| Simple | More secure, standard |

## Common Mistakes

- Logging or committing tokens/PATs.
- Requesting a new token for every call (slow, may hit limits) — cache until near expiry.
- Putting secrets inside JWT payloads, thinking they are encrypted.

## Interview Questions

### Q: What is an API token?
> level: Basic | type: Definition | exp: Fresher

A credential string sent with API calls, usually in the Authorization header, proving the caller's identity or permissions without sending a password.

### Q: What is a JWT and what are its parts?
> level: Intermediate | type: Internal working | exp: 1–2 years

A JSON Web Token: header (algorithm), payload (claims like sub, aud, exp, roles) and signature, each Base64URL-encoded and joined by dots. The signature lets the API verify it was issued by a trusted provider and not changed.

### Q: Your pipeline starts failing with 401 after running for about an hour. Why?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

The access token expired (typically ~60–90 minutes). Refresh the token before expiry or request a new one when a 401 occurs, then retry the call once.

## Practice

1. Decode a JWT at a trusted offline tool and list its claims.
2. Write a function that caches a token until 5 minutes before `exp`.

## Summary

- Token = **proof sent with each API call**.
- API keys vs short-lived OAuth JWTs.
- Cache, refresh, never log tokens.
