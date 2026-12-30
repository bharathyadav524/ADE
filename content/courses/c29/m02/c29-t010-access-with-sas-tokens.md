---
id: c29-t010
title: "Access with SAS tokens"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, access-with-sas-tokens]
objectives:
  - "Explain Access with SAS tokens clearly in an interview."
  - "Choose the right Azure service and validate it in production."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Topic-specific course review draft.
---
## Interview Question

**Access with SAS tokens**

## Short Interview Definition

A SAS token grants delegated, scoped and time-limited access to Azure Storage without exposing an account key to the recipient.

## Technical Definition

A SAS signs permissions, resource scope and expiry; user-delegation SAS uses Entra authorization and is preferred where supported.

## Detailed Explanation

**What it means:** A SAS token grants delegated, scoped and time-limited access to Azure Storage without exposing an account key to the recipient.

**What happens under the hood:** A SAS signs permissions, resource scope and expiry; user-delegation SAS uses Entra authorization and is preferred where supported.

**When to use it:** Give a vendor write-only access to a landing container for two hours.

**Design trade-off:** Issuing long-lived account SAS with broad read/write/delete permissions.

## Simple Explanation

Think about the job the service must do. A SAS token grants delegated, scoped and time-limited access to Azure Storage without exposing an account key to the recipient. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

Give a vendor write-only access to a landing container for two hours. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. A SAS signs permissions, resource scope and expiry; user-delegation SAS uses Entra authorization and is preferred where supported.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

Concept map for **Access with SAS tokens**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Storage & Databases<br/>module: Blob Storage"] --> T(["Access with SAS tokens"])
  T --> D["What it is<br/>A SAS signs permissions, resource<br/>scope and expiry, user-delegation<br/>SAS uses Entra authorization and<br/>is preferred where ..."]
  T --> W["Why it matters<br/>Give a vendor write-only access to<br/>a landing container for two hours."]
  D --> E["Real example<br/>Give a vendor write-only access to<br/>a landing container for two hours."]
  D --> M["Watch out<br/>Issuing long-lived account SAS<br/>with broad read/write/delete<br/>permissions."]
```

## Real-World Example

Give a vendor write-only access to a landing container for two hours.

## Platform Syntax Reference

```text
SAS design: container=landing; permissions=Create,Write; expiry=2h; HTTPS only
```

**Reference only, not executed:** Adapt account names, endpoints, permissions and versions.

## Common Mistakes

- Issuing long-lived account SAS with broad read/write/delete permissions.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Issuing long-lived account SAS with broad read/write/delete permissions.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: Access with SAS tokens?
> level: Basic | type: Definition

A SAS token grants delegated, scoped and time-limited access to Azure Storage without exposing an account key to the recipient.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

A SAS signs permissions, resource scope and expiry; user-delegation SAS uses Entra authorization and is preferred where supported.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

Give a vendor write-only access to a landing container for two hours. **Risk:** Issuing long-lived account SAS with broad read/write/delete permissions.

## Check Your Understanding

<details>
<summary>What is the key pitfall with access with sas tokens?</summary>

**Answer:** Issuing long-lived account SAS with broad read/write/delete permissions.

</details>

## Practice

1. Draft least-privilege SAS permissions, expiry and revocation strategy.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- A SAS token grants delegated, scoped and time-limited access to Azure Storage without exposing an account key to the recipient.
- A SAS signs permissions, resource scope and expiry; user-delegation SAS uses Entra authorization and is preferred where supported.
- **Avoid:** Issuing long-lived account SAS with broad read/write/delete permissions.
