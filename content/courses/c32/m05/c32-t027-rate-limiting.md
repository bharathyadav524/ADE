---
id: c32-t027
title: "Rate limiting"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [fastapi, backend, rate-limiting]
objectives:
  - "Explain Rate limiting in an interview."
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

**Rate limiting**

## Short Interview Definition

Rate limiting restricts request frequency or concurrent work per user/key/IP to protect services.

## Technical Definition

Token bucket/sliding window counters can run in Redis or an API gateway; return 429 and Retry-After when exceeded.

## Detailed Explanation

**Meaning:** Rate limiting restricts request frequency or concurrent work per user/key/IP to protect services.

**Execution details:** Token bucket/sliding window counters can run in Redis or an API gateway; return 429 and Retry-After when exceeded.

**Production example:** Limit costly LLM generation to 10 requests/minute per user.

**Critical failure mode:** Only limiting per IP behind a shared corporate proxy.

## Simple Explanation

Rate limiting restricts request frequency or concurrent work per user/key/IP to protect services. A reliable API behaves like a carefully controlled service counter: it checks the request, does only the permitted work and returns a predictable answer.

## Why It Matters

Limit costly LLM generation to 10 requests/minute per user. Clear contracts and failure handling prevent costly client and production issues.

## How It Works Internally

1. Receive and validate the HTTP request and caller identity.
2. Token bucket/sliding window counters can run in Redis or an API gateway; return 429 and Retry-After when exceeded.
3. Apply business rules and access controls before returning data.
4. Return documented status/response and record safe diagnostics.

## Visual Explanation

This diagram shows how **Rate limiting** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  C["client"] --> TB{"token bucket: tokens left?"}
  TB -->|"yes"| API["process request"]
  TB -->|"no"| E["429 Too Many Requests + Retry-After"]
  REF["refill N tokens per second"] -.-> TB
```

## Real-World Example

Limit costly LLM generation to 10 requests/minute per user.

## Common Mistakes

- Only limiting per IP behind a shared corporate proxy.
- Ignoring authentication, validation, timeout budgets or structured logs.

## Troubleshooting

**Specific issue:** Only limiting per IP behind a shared corporate proxy.

Reproduce with a minimal HTTP request; inspect method, URL, payload, status, correlation ID, exception and dependency latency. Compare the response to OpenAPI and test unauthorized access.

## Interview Questions

### Q: Rate limiting?
> level: Basic | type: Definition

Rate limiting restricts request frequency or concurrent work per user/key/IP to protect services.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Token bucket/sliding window counters can run in Redis or an API gateway; return 429 and Retry-After when exceeded.

### Q: Describe a production scenario and risk.
> level: Advanced | type: Scenario-based

Limit costly LLM generation to 10 requests/minute per user. **Risk:** Only limiting per IP behind a shared corporate proxy.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid for rate limiting?</summary>

**Answer:** Only limiting per IP behind a shared corporate proxy.

</details>

## Practice

1. Design per-user quotas and burst handling.
2. Write one success, one validation-error and one authorization-error test.

## Summary

- Rate limiting restricts request frequency or concurrent work per user/key/IP to protect services.
- Token bucket/sliding window counters can run in Redis or an API gateway; return 429 and Retry-After when exceeded.
- **Avoid:** Only limiting per IP behind a shared corporate proxy.
