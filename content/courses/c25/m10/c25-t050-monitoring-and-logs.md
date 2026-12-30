---
id: c25-t050
title: "Monitoring and logs"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-databricks, monitoring-and-logs]
objectives:
  - "Explain Monitoring and logs in an interview."
  - "Describe the implementation and operational risks."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Initial topic-specific review draft.
---

## Interview Question

**Monitoring and logs**

## Short Interview Definition

Databricks monitoring combines job run history, Spark UI, query profiles, audit logs and system tables.

## Technical Definition

Use job failure notifications, compute metrics and available system.billing/system.access tables to track operations.

## Detailed Explanation

Databricks monitoring combines job run history, Spark UI, query profiles, audit logs and system tables. Use job failure notifications, compute metrics and available system.billing/system.access tables to track operations. In an enterprise implementation, define the owner, permissions, configuration and measurable success criteria before production rollout.

## Simple Explanation

Think of this as one part of a data platform workflow: monitoring and logs leads to configure / authorize, then execute / evaluate, and finally observe / verify. Each step has a separate responsibility.

## Why It Matters

Build a dashboard of failed jobs and DBU usage by team. Understanding monitoring and logs helps you choose the right implementation and avoid avoidable production failures.

## How It Works Internally

1. Establish the required identity, input and configuration for monitoring and logs.
2. Use job failure notifications, compute metrics and available system.billing/system.access tables to track operations.
3. Run or query the configured resource and inspect outputs, metrics or permissions.
4. Handle retries, failures and audit evidence before promoting to production.

## Visual Explanation

Concept map for **Monitoring and logs**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Databricks<br/>module: Performance & Operations"] --> T(["Monitoring and logs"])
  T --> D["What it is<br/>Use job failure notifications,<br/>compute metrics and available<br/>system.billing/system.access<br/>tables to track operations."]
  T --> W["Why it matters<br/>Build a dashboard of failed jobs<br/>and DBU usage by team."]
  D --> E["Real example<br/>Build a dashboard of failed jobs<br/>and DBU usage by team."]
  D --> M["Watch out<br/>Relying only on notebook print<br/>statements for production<br/>observability."]
```

## Real-World Example

Build a dashboard of failed jobs and DBU usage by team.

## Common Mistakes

- Relying only on notebook print statements for production observability.
- Skipping a representative test with production-like data and permissions.

## Troubleshooting

If monitoring and logs behaves unexpectedly, check the exact exception and affected run, verify identities and configuration, then compare the observed output with the expected result. Specifically watch for: relying only on notebook print statements for production observability.

## Interview Questions

### Q: Monitoring and logs?
> level: Basic | type: Definition

Databricks monitoring combines job run history, Spark UI, query profiles, audit logs and system tables.

### Q: What happens internally?
> level: Intermediate | type: Scenario-based

Use job failure notifications, compute metrics and available system.billing/system.access tables to track operations.

### Q: Describe a production use case and a risk.
> level: Advanced | type: Scenario-based

Use case: Build a dashboard of failed jobs and DBU usage by team. Risk: Relying only on notebook print statements for production observability.

## Check Your Understanding

<details>
<summary>What is the key production risk for monitoring and logs?</summary>

**Answer:** Relying only on notebook print statements for production observability.

</details>

## Practice

1. Sketch the data or control flow for monitoring and logs.
2. Explain how you would test this scenario: Build a dashboard of failed jobs and DBU usage by team.

## Summary

- Databricks monitoring combines job run history, Spark UI, query profiles, audit logs and system tables.
- Use job failure notifications, compute metrics and available system.billing/system.access tables to track operations.
- Avoid: Relying only on notebook print statements for production observability.
