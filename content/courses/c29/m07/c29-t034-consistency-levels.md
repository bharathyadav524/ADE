---
id: c29-t034
title: "Consistency levels"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, consistency-levels]
objectives:
  - "Explain Consistency levels clearly in an interview."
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

**Consistency levels**

## Short Interview Definition

Cosmos DB offers Strong, Bounded Staleness, Session, Consistent Prefix and Eventual consistency.

## Technical Definition

Stronger guarantees can increase latency or constrain region configuration; Session is commonly used for read-your-writes within a session.

## Detailed Explanation

**What it means:** Cosmos DB offers Strong, Bounded Staleness, Session, Consistent Prefix and Eventual consistency.

**What happens under the hood:** Stronger guarantees can increase latency or constrain region configuration; Session is commonly used for read-your-writes within a session.

**When to use it:** Use Session for user profile updates; evaluate Strong only if business needs it.

**Design trade-off:** Assuming eventual consistency provides immediate read-your-writes globally.

## Simple Explanation

Think about the job the service must do. Cosmos DB offers Strong, Bounded Staleness, Session, Consistent Prefix and Eventual consistency. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

Use Session for user profile updates; evaluate Strong only if business needs it. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. Stronger guarantees can increase latency or constrain region configuration; Session is commonly used for read-your-writes within a session.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

This diagram shows how **Consistency levels** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  APP["app"] --> C["Cosmos DB container<br/>partition key /customerId"]
  C --> P1["logical partition A"]
  C --> P2["logical partition B"]
  C --> RU["cost in Request Units"]
  C --> GEO["multi-region replicas<br/>Strong ... Session ... Eventual"]
```

## Real-World Example

Use Session for user profile updates; evaluate Strong only if business needs it.

## Platform Syntax Reference

```text
Strong > Bounded Staleness > Session > Consistent Prefix > Eventual (ordering by strength)
```

**Reference only, not executed:** Adapt account names, endpoints, permissions and versions.

## Common Mistakes

- Assuming eventual consistency provides immediate read-your-writes globally.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Assuming eventual consistency provides immediate read-your-writes globally.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: Consistency levels?
> level: Basic | type: Definition

Cosmos DB offers Strong, Bounded Staleness, Session, Consistent Prefix and Eventual consistency.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Stronger guarantees can increase latency or constrain region configuration; Session is commonly used for read-your-writes within a session.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

Use Session for user profile updates; evaluate Strong only if business needs it. **Risk:** Assuming eventual consistency provides immediate read-your-writes globally.

## Check Your Understanding

<details>
<summary>What is the key pitfall with consistency levels?</summary>

**Answer:** Assuming eventual consistency provides immediate read-your-writes globally.

</details>

## Practice

1. Choose consistency for shopping cart versus public analytics feed.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- Cosmos DB offers Strong, Bounded Staleness, Session, Consistent Prefix and Eventual consistency.
- Stronger guarantees can increase latency or constrain region configuration; Session is commonly used for read-your-writes within a session.
- **Avoid:** Assuming eventual consistency provides immediate read-your-writes globally.
