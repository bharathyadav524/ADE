---
id: c32-t025
title: "API keys"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [fastapi, backend, api-keys]
objectives:
  - "Explain API keys in an interview."
  - "Implement a reliable secure backend endpoint."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 32 review draft.
---
## Interview Question

**API keys**

## Short Interview Definition

API keys are shared bearer secrets used for simple service-to-service access and metering.

## Technical Definition

Clients send key in header; server compares securely, rotates/revokes and enforces scope/quotas; keys do not identify end users well.

## Detailed Explanation

**Meaning:** API keys are shared bearer secrets used for simple service-to-service access and metering.

**Execution details:** Clients send key in header; server compares securely, rotates/revokes and enforces scope/quotas; keys do not identify end users well.

**Production example:** Protect an internal ingestion API with a rotated key.

**Critical failure mode:** Embedding API keys in frontend JavaScript or URLs.

## Simple Explanation

API keys are shared bearer secrets used for simple service-to-service access and metering. A reliable API behaves like a carefully controlled service counter: it checks the request, does only the permitted work and returns a predictable answer.

## Why It Matters

Protect an internal ingestion API with a rotated key. Clear contracts and failure handling prevent costly client and production issues.

## How It Works Internally

1. Receive and validate the HTTP request and caller identity.
2. Clients send key in header; server compares securely, rotates/revokes and enforces scope/quotas; keys do not identify end users well.
3. Apply business rules and access controls before returning data.
4. Return documented status/response and record safe diagnostics.

## Visual Explanation

This diagram shows how **API keys** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
sequenceDiagram
  participant C as Client
  participant IdP as Entra ID
  participant API as API
  C->>IdP: client credentials / login
  IdP-->>C: JWT access token (signed, expires)
  C->>API: GET /data  Authorization: Bearer JWT
  API->>API: verify signature, audience, expiry, scopes
  API-->>C: 200 data or 401/403
```

## Real-World Example

Protect an internal ingestion API with a rotated key.

## Common Mistakes

- Embedding API keys in frontend JavaScript or URLs.
- Ignoring authentication, validation, timeout budgets or structured logs.

## Troubleshooting

**Specific issue:** Embedding API keys in frontend JavaScript or URLs.

Reproduce with a minimal HTTP request; inspect method, URL, payload, status, correlation ID, exception and dependency latency. Compare the response to OpenAPI and test unauthorized access.

## Interview Questions

### Q: API keys?
> level: Basic | type: Definition

API keys are shared bearer secrets used for simple service-to-service access and metering.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Clients send key in header; server compares securely, rotates/revokes and enforces scope/quotas; keys do not identify end users well.

### Q: Describe a production scenario and risk.
> level: Advanced | type: Scenario-based

Protect an internal ingestion API with a rotated key. **Risk:** Embedding API keys in frontend JavaScript or URLs.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid for api keys?</summary>

**Answer:** Embedding API keys in frontend JavaScript or URLs.

</details>

## Practice

1. Design key rotation without downtime.
2. Write one success, one validation-error and one authorization-error test.

## Summary

- API keys are shared bearer secrets used for simple service-to-service access and metering.
- Clients send key in header; server compares securely, rotates/revokes and enforces scope/quotas; keys do not identify end users well.
- **Avoid:** Embedding API keys in frontend JavaScript or URLs.
