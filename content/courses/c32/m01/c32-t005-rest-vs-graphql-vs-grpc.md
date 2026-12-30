---
id: c32-t005
title: "REST vs GraphQL vs gRPC"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [fastapi, backend, rest-vs-graphql-vs-grpc]
objectives:
  - "Explain REST vs GraphQL vs gRPC in an interview."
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

**REST vs GraphQL vs gRPC**

## Short Interview Definition

REST exposes resource endpoints, GraphQL lets clients select response fields, and gRPC uses typed protobuf service calls.

## Technical Definition

REST typically uses HTTP/JSON; GraphQL resolves a query graph; gRPC commonly uses HTTP/2 with binary protobuf and streaming.

## Detailed Explanation

**Meaning:** REST exposes resource endpoints, GraphQL lets clients select response fields, and gRPC uses typed protobuf service calls.

**Execution details:** REST typically uses HTTP/JSON; GraphQL resolves a query graph; gRPC commonly uses HTTP/2 with binary protobuf and streaming.

**Production example:** Use REST for public CRUD, GraphQL for complex frontend composition, gRPC for internal high-throughput services.

**Critical failure mode:** Choosing GraphQL without query complexity limits or gRPC for browser clients without gateway planning.

## Simple Explanation

REST exposes resource endpoints, GraphQL lets clients select response fields, and gRPC uses typed protobuf service calls. A reliable API behaves like a carefully controlled service counter: it checks the request, does only the permitted work and returns a predictable answer.

## Why It Matters

Use REST for public CRUD, GraphQL for complex frontend composition, gRPC for internal high-throughput services. Clear contracts and failure handling prevent costly client and production issues.

## How It Works Internally

1. Receive and validate the HTTP request and caller identity.
2. REST typically uses HTTP/JSON; GraphQL resolves a query graph; gRPC commonly uses HTTP/2 with binary protobuf and streaming.
3. Apply business rules and access controls before returning data.
4. Return documented status/response and record safe diagnostics.

## Visual Explanation

This diagram shows how **REST vs GraphQL vs gRPC** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R["/orders resource"] --> G["GET /orders/42 read (safe)"]
  R --> P["POST /orders create"]
  R --> PU["PUT /orders/42 replace (idempotent)"]
  R --> PA["PATCH /orders/42 partial update"]
  R --> D["DELETE /orders/42 remove (idempotent)"]
```

## Real-World Example

Use REST for public CRUD, GraphQL for complex frontend composition, gRPC for internal high-throughput services.

## Common Mistakes

- Choosing GraphQL without query complexity limits or gRPC for browser clients without gateway planning.
- Ignoring authentication, validation, timeout budgets or structured logs.

## Troubleshooting

**Specific issue:** Choosing GraphQL without query complexity limits or gRPC for browser clients without gateway planning.

Reproduce with a minimal HTTP request; inspect method, URL, payload, status, correlation ID, exception and dependency latency. Compare the response to OpenAPI and test unauthorized access.

## Interview Questions

### Q: REST vs GraphQL vs gRPC?
> level: Basic | type: Definition

REST exposes resource endpoints, GraphQL lets clients select response fields, and gRPC uses typed protobuf service calls.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

REST typically uses HTTP/JSON; GraphQL resolves a query graph; gRPC commonly uses HTTP/2 with binary protobuf and streaming.

### Q: Describe a production scenario and risk.
> level: Advanced | type: Scenario-based

Use REST for public CRUD, GraphQL for complex frontend composition, gRPC for internal high-throughput services. **Risk:** Choosing GraphQL without query complexity limits or gRPC for browser clients without gateway planning.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid for rest vs graphql vs grpc?</summary>

**Answer:** Choosing GraphQL without query complexity limits or gRPC for browser clients without gateway planning.

</details>

## Practice

1. Compare authentication, caching, tooling and streaming support.
2. Write one success, one validation-error and one authorization-error test.

## Summary

- REST exposes resource endpoints, GraphQL lets clients select response fields, and gRPC uses typed protobuf service calls.
- REST typically uses HTTP/JSON; GraphQL resolves a query graph; gRPC commonly uses HTTP/2 with binary protobuf and streaming.
- **Avoid:** Choosing GraphQL without query complexity limits or gRPC for browser clients without gateway planning.
