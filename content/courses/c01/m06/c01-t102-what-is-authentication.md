---
id: c01-t102
title: "What is Authentication?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [security, authentication]
objectives:
  - "Define authentication and factors."
  - "Explain password hashing and MFA."
  - "Know Azure identity options."
prerequisites: [c01-t101]
related: [c01-t103]
glossary:
  - term: "Authentication"
    definition: "The process of verifying the identity of a user, service or device."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Authentication?**

## Technical Definition

**Authentication (AuthN)** is the process of **verifying who someone or something is** — a user, application or device — before granting access. It uses **factors**: something you **know** (password), **have** (phone, hardware key, certificate) or **are** (biometrics). **MFA** combines two or more. Services authenticate with **keys, certificates, client secrets, or managed identities**. Standards: OAuth 2.0 / **OpenID Connect**, SAML, Kerberos.

## Simple Explanation

Authentication is showing your ID card at the office gate. The guard checks that you really are Bharath — not yet what rooms you may enter.

## Why It Matters

Every connection in a data platform authenticates: ADF to SQL, Databricks to ADLS, Power BI to the warehouse. Preferring **managed identities** and **service principals with Key Vault** over passwords in code is a key security interview topic.

## How It Works Internally

1. The user/service presents credentials.
2. The identity provider (e.g. Microsoft Entra ID) verifies them — passwords are compared as **salted hashes**, never stored in plain text.
3. If MFA is required, a second factor is checked.
4. A **token** or session is issued that proves the identity for a limited time.
5. Subsequent requests present the token instead of the password.

## Visual Explanation

![Authentication answers "who are you?"](images/courses/c01/authn-vs-authz.svg "Authentication answers "who are you?"")

## Practical Implementation

Try it yourself:

```python
import hashlib, hmac, os

def hash_password(password, salt=None):
    salt = salt or os.urandom(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 200_000)
    return salt, digest

salt, stored = hash_password("S3cure!Pass")          # what the database keeps

def login(attempt):
    _, digest = hash_password(attempt, salt)
    return hmac.compare_digest(digest, stored)

print("Stored hash length:", len(stored), "bytes (no plain password stored)")
print("Correct password :", login("S3cure!Pass"))
print("Wrong password   :", login("s3cure!pass"))
```

## Expected Output

```output
Stored hash length: 32 bytes (no plain password stored)
Correct password : True
Wrong password   : False
```

## Comparisons

| Method | Used by | Note |
|---|---|---|
| Password + MFA | People | MFA blocks most account takeovers |
| Client secret | Apps (service principal) | Store in Key Vault, rotate |
| Certificate | Apps | Stronger than secrets |
| Managed identity | Azure resources | No secret to manage |

## Common Mistakes

- Storing passwords in plain text or with fast hashes (MD5/SHA-1 without salt).
- Hard-coding client secrets in notebooks or Git.
- Sharing one admin account among a team.

## Interview Questions

### Q: What is authentication?
> level: Basic | type: Definition | exp: Fresher

Verifying the identity of a user, service or device using credentials such as passwords, certificates, tokens or biometrics.

### Q: What is MFA and why is it important?
> level: Basic | type: Conceptual | exp: Fresher

Multi-factor authentication requires two or more factor types (know, have, are). A stolen password alone is not enough, which blocks most account compromises.

### Q: How should an ADF pipeline authenticate to Azure SQL and ADLS?
> level: Intermediate | type: Production engineering | exp: 1–2 years

Prefer the factory's system-assigned managed identity: grant it database user/roles and storage RBAC (e.g., Storage Blob Data Contributor). If not possible, use a service principal with its secret in Key Vault. Avoid SQL passwords in linked services.

## Practice

1. Enable MFA on one of your personal accounts.
2. Explain why the same password with different salts gives different hashes.

## Summary

- AuthN = **prove who you are**.
- Hash + salt passwords; use MFA.
- Managed identity > secrets in code.
