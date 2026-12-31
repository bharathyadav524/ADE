---
id: c01-t091
title: "What is Backend?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [web, backend]
objectives:
  - "Define backend development."
  - "List backend responsibilities."
  - "Connect backend to data engineering."
prerequisites: [c01-t090]
related: [c01-t092]
glossary:
  - term: "Backend"
    definition: "The server-side part of an application that handles business logic, data access, security and integrations."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Backend?**

## Technical Definition

The **backend** is the **server-side** part of an application that users do not see. It exposes **APIs**, implements **business logic**, performs **authentication and authorization**, reads and writes **databases**, integrates with other services and queues, and runs **background jobs**. Common stacks: Python (FastAPI, Django), Java (Spring), C# (.NET), Node.js.

## Simple Explanation

The backend is the kitchen of a restaurant: customers never enter it, but it prepares every order, checks stock and keeps the books.

## Why It Matters

Data engineering overlaps heavily with backend work: ingestion services, REST APIs that serve curated data, event consumers, scheduled jobs and integration with Azure services all follow backend patterns (idempotency, retries, logging, configuration).

## How It Works Internally

1. Receives a request through an API route.
2. Authenticates the caller (token) and checks permissions.
3. Validates input.
4. Executes business logic and data access (SQL, cache, other APIs).
5. Returns a response and logs/monitors the operation; long work goes to queues.

## Visual Explanation

![Backend = logic + data tiers](images/courses/c01/three-tier-web.svg "Backend = logic + data tiers")

## Practical Implementation

Try it yourself:

```python
import sqlite3, json

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE stock (sku TEXT PRIMARY KEY, qty INT)")
db.execute("INSERT INTO stock VALUES ('PEN', 5)")

def place_order(payload):
    order = json.loads(payload)
    if order.get("qty", 0) <= 0:
        return 400, "qty must be positive"
    row = db.execute("SELECT qty FROM stock WHERE sku = ?", (order["sku"],)).fetchone()
    if not row or row[0] < order["qty"]:
        return 409, "insufficient stock"
    db.execute("UPDATE stock SET qty = qty - ? WHERE sku = ?", (order["qty"], order["sku"]))
    return 201, "order placed"

for p in ['{"sku": "PEN", "qty": 3}', '{"sku": "PEN", "qty": 3}', '{"sku": "PEN", "qty": 0}']:
    print(*place_order(p))
```

## Expected Output

```output
201 order placed
409 insufficient stock
400 qty must be positive
```

## Comparisons

| Backend concern | Example |
|---|---|
| API | `POST /orders` |
| Business rule | Cannot sell more than stock |
| Security | Token validation, roles |
| Data | SQL transactions |
| Async work | Queue + worker for emails/exports |

## Common Mistakes

- Building SQL with string concatenation (SQL injection) — use parameters as above.
- No input validation or clear error codes.
- Doing everything synchronously in the request.

## Interview Questions

### Q: What is backend development?
> level: Basic | type: Definition | exp: Fresher

Building the server-side part of an application: APIs, business logic, authentication, data access and integrations that the frontend uses.

### Q: Why use parameterized queries in the backend?
> level: Intermediate | type: Production engineering | exp: 1–2 years

They send data separately from SQL text, preventing SQL injection and allowing plan reuse. Never concatenate user input into SQL strings.

### Q: How is backend engineering related to data engineering?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Both build reliable server-side systems: APIs and services that move and serve data, handle retries and idempotency, use databases and queues, and need logging, monitoring and CI/CD.

## Practice

1. Add a check for unknown SKU returning 404.
2. List the backend steps for a "reset password" feature.

## Summary

- Backend = **logic, security, data, integrations**.
- Validate input; use parameterized SQL.
- Many patterns are shared with data engineering.
