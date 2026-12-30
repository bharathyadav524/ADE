---
id: c32-t019
title: "Connecting to databases"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [fastapi, backend, connecting-to-databases]
objectives:
  - "Explain Connecting to databases in an interview."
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

**Connecting to databases**

## Short Interview Definition

Database connections should use configuration, least privilege, pooling and transaction boundaries.

## Technical Definition

An engine/driver opens network sessions; requests obtain a session, execute parameterized SQL and close/rollback safely.

## Detailed Explanation

**Meaning:** Database connections should use configuration, least privilege, pooling and transaction boundaries.

**Execution details:** An engine/driver opens network sessions; requests obtain a session, execute parameterized SQL and close/rollback safely.

**Production example:** Connect FastAPI to Azure SQL with Entra authentication.

**Critical failure mode:** Building SQL strings with untrusted user input.

## Simple Explanation

Database connections should use configuration, least privilege, pooling and transaction boundaries. A reliable API behaves like a carefully controlled service counter: it checks the request, does only the permitted work and returns a predictable answer.

## Why It Matters

Connect FastAPI to Azure SQL with Entra authentication. Clear contracts and failure handling prevent costly client and production issues.

## How It Works Internally

1. Receive and validate the HTTP request and caller identity.
2. An engine/driver opens network sessions; requests obtain a session, execute parameterized SQL and close/rollback safely.
3. Apply business rules and access controls before returning data.
4. Return documented status/response and record safe diagnostics.

## Visual Explanation

This diagram shows how **Connecting to databases** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R1["request 1"] --> POOL["connection pool (size 10)"]
  R2["request 2"] --> POOL
  POOL --> DB[("PostgreSQL / Azure SQL")]
  POOL --> RET["connection returned after use"]
```

## Real-World Example

Connect FastAPI to Azure SQL with Entra authentication.

## Common Mistakes

- Building SQL strings with untrusted user input.
- Ignoring authentication, validation, timeout budgets or structured logs.

## Troubleshooting

**Specific issue:** Building SQL strings with untrusted user input.

Reproduce with a minimal HTTP request; inspect method, URL, payload, status, correlation ID, exception and dependency latency. Compare the response to OpenAPI and test unauthorized access.

## Interview Questions

### Q: Connecting to databases?
> level: Basic | type: Definition

Database connections should use configuration, least privilege, pooling and transaction boundaries.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

An engine/driver opens network sessions; requests obtain a session, execute parameterized SQL and close/rollback safely.

### Q: Describe a production scenario and risk.
> level: Advanced | type: Scenario-based

Connect FastAPI to Azure SQL with Entra authentication. **Risk:** Building SQL strings with untrusted user input.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid for connecting to databases?</summary>

**Answer:** Building SQL strings with untrusted user input.

</details>

## Practice

1. Use parameterized queries and separate read/write identities.
2. Write one success, one validation-error and one authorization-error test.

## Summary

- Database connections should use configuration, least privilege, pooling and transaction boundaries.
- An engine/driver opens network sessions; requests obtain a session, execute parameterized SQL and close/rollback safely.
- **Avoid:** Building SQL strings with untrusted user input.
