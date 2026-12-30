---
id: c32-t036
title: "API versioning"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [fastapi, backend, api-versioning]
objectives:
  - "Explain API versioning in an interview."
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

**API versioning**

## Short Interview Definition

API versioning lets clients migrate when request or response contracts change.

## Technical Definition

Use /v1 paths, headers or media types; deprecate gradually and test backward compatibility.

## Detailed Explanation

**Meaning:** API versioning lets clients migrate when request or response contracts change.

**Execution details:** Use /v1 paths, headers or media types; deprecate gradually and test backward compatibility.

**Production example:** Introduce /v2/orders with a new response field policy.

**Critical failure mode:** Breaking existing mobile clients with an unannounced schema change.

## Simple Explanation

API versioning lets clients migrate when request or response contracts change. A reliable API behaves like a carefully controlled service counter: it checks the request, does only the permitted work and returns a predictable answer.

## Why It Matters

Introduce /v2/orders with a new response field policy. Clear contracts and failure handling prevent costly client and production issues.

## How It Works Internally

1. Receive and validate the HTTP request and caller identity.
2. Use /v1 paths, headers or media types; deprecate gradually and test backward compatibility.
3. Apply business rules and access controls before returning data.
4. Return documented status/response and record safe diagnostics.

## Visual Explanation

Concept map for **API versioning**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["APIs, FastAPI & Backend Engineering<br/>module: Testing & Operations"] --> T(["API versioning"])
  T --> D["What it is<br/>Use /v1 paths, headers or media<br/>types, deprecate gradually and<br/>test backward compatibility."]
  T --> W["Why it matters<br/>Introduce /v2/orders with a new<br/>response field policy."]
  D --> E["Real example<br/>Introduce /v2/orders with a new<br/>response field policy."]
  D --> M["Watch out<br/>Breaking existing mobile clients<br/>with an unannounced schema change."]
```

## Real-World Example

Introduce /v2/orders with a new response field policy.

## Common Mistakes

- Breaking existing mobile clients with an unannounced schema change.
- Ignoring authentication, validation, timeout budgets or structured logs.

## Troubleshooting

**Specific issue:** Breaking existing mobile clients with an unannounced schema change.

Reproduce with a minimal HTTP request; inspect method, URL, payload, status, correlation ID, exception and dependency latency. Compare the response to OpenAPI and test unauthorized access.

## Interview Questions

### Q: API versioning?
> level: Basic | type: Definition

API versioning lets clients migrate when request or response contracts change.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Use /v1 paths, headers or media types; deprecate gradually and test backward compatibility.

### Q: Describe a production scenario and risk.
> level: Advanced | type: Scenario-based

Introduce /v2/orders with a new response field policy. **Risk:** Breaking existing mobile clients with an unannounced schema change.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid for api versioning?</summary>

**Answer:** Breaking existing mobile clients with an unannounced schema change.

</details>

## Practice

1. Write a compatibility and deprecation plan.
2. Write one success, one validation-error and one authorization-error test.

## Summary

- API versioning lets clients migrate when request or response contracts change.
- Use /v1 paths, headers or media types; deprecate gradually and test backward compatibility.
- **Avoid:** Breaking existing mobile clients with an unannounced schema change.
