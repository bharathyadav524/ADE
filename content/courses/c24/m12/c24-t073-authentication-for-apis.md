---
id: c24-t073
title: "Authentication for APIs"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, authentication-for-apis]
objectives:
  - "'Authentication for APIs' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t072]
related: [c24-t071, c24-t082]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Authentication for APIs**

## Short Interview Definition

API authentication in ADF uses anonymous, basic, service principal, managed identity, OAuth2 client credentials or header tokens/keys.

## Technical Definition

REST linked service auth types include Anonymous, Basic, AAD Service Principal, Managed Identity, OAuth2 Client Credential. API keys go in additional headers from Key Vault. For custom token flows: Web activity gets token (secureOutput) then Copy uses header `Authorization: Bearer @{...}`.

## Detailed Explanation

Prefer managed identity for Azure-protected APIs; store secrets in Key Vault.

## Simple Explanation

Showing an ID card at a gate.

## Why It Matters

Security + API question.

## How It Works Internally

1. Pick auth type.
2. Store secrets in Key Vault.
3. For custom tokens, Web then Copy.
4. Secure outputs.

## Visual Explanation

Concept map for **Authentication for APIs**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: REST API Integration"] --> T(["Authentication for APIs"])
  T --> D["What it is<br/>REST linked service auth types<br/>include Anonymous, Basic, AAD<br/>Service Principal, Managed<br/>Identity, OAuth2 Client ..."]
  T --> W["Why it matters<br/>Security + API question."]
  D --> E["Real example<br/>OAuth token fetched once and used<br/>for all pages."]
  D --> M["Watch out<br/>Token visible in logs."]
```

## Real-World Example

OAuth token fetched once and used for all pages.

## Platform Syntax Reference

```json
"additionalHeaders": { "Authorization": "Bearer @{activity('GetToken').output.access_token}" }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Token visible in logs.
- Hard-coded API keys.

## Troubleshooting

401 → token expired/scope wrong; 403 → permissions.

## Interview Questions

### Q: Which auth types does REST support?
> level: Intermediate | type: Definition

Anonymous, Basic, Service principal, Managed identity, OAuth2 client credentials.

### Q: How to use custom token?
> level: Intermediate | type: Scenario-based

Web activity gets token, Copy uses Authorization header.

### Q: Hide token?
> level: Basic | type: Definition

secureOutput/secureInput.

## Check Your Understanding

<details>
<summary>Where store API keys?</summary>

**Answer:** Key Vault.

</details>

## Practice

1. Get token via Web and call API with Copy.

## Summary

- Many auth types.
- Key Vault.
- Secure outputs.
