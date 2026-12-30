---
id: c32-t012
title: "Dependency injection"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [fastapi, backend, dependency-injection]
objectives:
  - "Explain Dependency injection in an interview."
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

**Dependency injection**

## Short Interview Definition

Dependency injection provides reusable request-scoped objects such as DB sessions, auth checks and settings.

## Technical Definition

Depends resolves dependencies and subdependencies, manages yield cleanup, and supports test overrides.

## Detailed Explanation

**Meaning:** Dependency injection provides reusable request-scoped objects such as DB sessions, auth checks and settings.

**Execution details:** Depends resolves dependencies and subdependencies, manages yield cleanup, and supports test overrides.

**Production example:** Inject a database session and current_user into endpoints.

**Critical failure mode:** Creating a new database engine per request or leaking sessions.

## Simple Explanation

Dependency injection provides reusable request-scoped objects such as DB sessions, auth checks and settings. A reliable API behaves like a carefully controlled service counter: it checks the request, does only the permitted work and returns a predictable answer.

## Why It Matters

Inject a database session and current_user into endpoints. Clear contracts and failure handling prevent costly client and production issues.

## How It Works Internally

1. Receive and validate the HTTP request and caller identity.
2. Depends resolves dependencies and subdependencies, manages yield cleanup, and supports test overrides.
3. Apply business rules and access controls before returning data.
4. Return documented status/response and record safe diagnostics.

## Visual Explanation

This diagram shows how **Dependency injection** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  REQ["POST /orders JSON"] --> R["FastAPI router"]
  R --> V["Pydantic validation<br/>422 if invalid"]
  V --> DEP["Depends: auth, DB session"]
  DEP --> H["handler logic"]
  H --> RM["response_model serializes"]
  RM --> RES["201 JSON"]
```

## Real-World Example

Inject a database session and current_user into endpoints.

## Platform Syntax Reference

```python
from fastapi import Depends
def get_db():
    db = SessionLocal()
    try: yield db
    finally: db.close()
```

**Reference only:** Illustrative code; dependencies and surrounding application context may be required.

## Common Mistakes

- Creating a new database engine per request or leaking sessions.
- Ignoring authentication, validation, timeout budgets or structured logs.

## Troubleshooting

**Specific issue:** Creating a new database engine per request or leaking sessions.

Reproduce with a minimal HTTP request; inspect method, URL, payload, status, correlation ID, exception and dependency latency. Compare the response to OpenAPI and test unauthorized access.

## Interview Questions

### Q: Dependency injection?
> level: Basic | type: Definition

Dependency injection provides reusable request-scoped objects such as DB sessions, auth checks and settings.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Depends resolves dependencies and subdependencies, manages yield cleanup, and supports test overrides.

### Q: Describe a production scenario and risk.
> level: Advanced | type: Scenario-based

Inject a database session and current_user into endpoints. **Risk:** Creating a new database engine per request or leaking sessions.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid for dependency injection?</summary>

**Answer:** Creating a new database engine per request or leaking sessions.

</details>

## Practice

1. Implement a yield-based DB dependency and override it in tests.
2. Write one success, one validation-error and one authorization-error test.

## Summary

- Dependency injection provides reusable request-scoped objects such as DB sessions, auth checks and settings.
- Depends resolves dependencies and subdependencies, manages yield cleanup, and supports test overrides.
- **Avoid:** Creating a new database engine per request or leaking sessions.
