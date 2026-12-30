---
id: c32-t010
title: "Response models"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [fastapi, backend, response-models]
objectives:
  - "Explain Response models in an interview."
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

**Response models**

## Short Interview Definition

Response models validate, filter and document returned API data.

## Technical Definition

response_model selects output fields and schema; it can exclude sensitive internal fields and detect invalid response shapes.

## Detailed Explanation

**Meaning:** Response models validate, filter and document returned API data.

**Execution details:** response_model selects output fields and schema; it can exclude sensitive internal fields and detect invalid response shapes.

**Production example:** Return public user profile without password_hash.

**Critical failure mode:** Returning raw ORM objects that leak internal columns.

## Simple Explanation

Response models validate, filter and document returned API data. A reliable API behaves like a carefully controlled service counter: it checks the request, does only the permitted work and returns a predictable answer.

## Why It Matters

Return public user profile without password_hash. Clear contracts and failure handling prevent costly client and production issues.

## How It Works Internally

1. Receive and validate the HTTP request and caller identity.
2. response_model selects output fields and schema; it can exclude sensitive internal fields and detect invalid response shapes.
3. Apply business rules and access controls before returning data.
4. Return documented status/response and record safe diagnostics.

## Visual Explanation

This diagram shows how **Response models** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Return public user profile without password_hash.

## Platform Syntax Reference

```python
class UserPublic(BaseModel):
    id: int
    name: str
@app.get("/users/{id}", response_model=UserPublic)
def user(id: int): return {"id":id,"name":"A","password_hash":"secret"}
```

**Reference only:** Illustrative code; dependencies and surrounding application context may be required.

## Common Mistakes

- Returning raw ORM objects that leak internal columns.
- Ignoring authentication, validation, timeout budgets or structured logs.

## Troubleshooting

**Specific issue:** Returning raw ORM objects that leak internal columns.

Reproduce with a minimal HTTP request; inspect method, URL, payload, status, correlation ID, exception and dependency latency. Compare the response to OpenAPI and test unauthorized access.

## Interview Questions

### Q: Response models?
> level: Basic | type: Definition

Response models validate, filter and document returned API data.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

response_model selects output fields and schema; it can exclude sensitive internal fields and detect invalid response shapes.

### Q: Describe a production scenario and risk.
> level: Advanced | type: Scenario-based

Return public user profile without password_hash. **Risk:** Returning raw ORM objects that leak internal columns.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid for response models?</summary>

**Answer:** Returning raw ORM objects that leak internal columns.

</details>

## Practice

1. Define separate input, database and public response schemas.
2. Write one success, one validation-error and one authorization-error test.

## Summary

- Response models validate, filter and document returned API data.
- response_model selects output fields and schema; it can exclude sensitive internal fields and detect invalid response shapes.
- **Avoid:** Returning raw ORM objects that leak internal columns.
