---
id: c25-t023
title: "Service principals and secrets"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-databricks, service-principals-and-secrets]
objectives:
  - "Explain Service principals and secrets in an interview."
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

**Service principals and secrets**

## Short Interview Definition

Service principals are application identities used for automation and resource access; secrets must be managed securely.

## Technical Definition

Entra ID issues tokens to identities with assigned roles; prefer managed identities or workload federation where supported.

## Detailed Explanation

Service principals are application identities used for automation and resource access; secrets must be managed securely. Entra ID issues tokens to identities with assigned roles; prefer managed identities or workload federation where supported. In an enterprise implementation, define the owner, permissions, configuration and measurable success criteria before production rollout.

## Simple Explanation

Think of this as one part of a data platform workflow: service principals and secrets leads to configure / authorize, then execute / evaluate, and finally observe / verify. Each step has a separate responsibility.

## Why It Matters

Let a deployment pipeline authenticate without a human password. Understanding service principals and secrets helps you choose the right implementation and avoid avoidable production failures.

## How It Works Internally

1. Establish the required identity, input and configuration for service principals and secrets.
2. Entra ID issues tokens to identities with assigned roles; prefer managed identities or workload federation where supported.
3. Run or query the configured resource and inspect outputs, metrics or permissions.
4. Handle retries, failures and audit evidence before promoting to production.

## Visual Explanation

This diagram shows how **Service principals and secrets** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  APP["App Service / ADF / Databricks"] --> MI["managed identity (no secret stored)"]
  MI --> E["Entra ID issues token"]
  E --> KV["Key Vault"]
  E --> ST["Storage"]
  E --> SQL["Azure SQL"]
```

## Real-World Example

Let a deployment pipeline authenticate without a human password.

## Common Mistakes

- Granting Contributor at subscription scope when narrower data access suffices.
- Skipping a representative test with production-like data and permissions.

## Troubleshooting

If service principals and secrets behaves unexpectedly, check the exact exception and affected run, verify identities and configuration, then compare the observed output with the expected result. Specifically watch for: granting contributor at subscription scope when narrower data access suffices.

## Interview Questions

### Q: Service principals and secrets?
> level: Basic | type: Definition

Service principals are application identities used for automation and resource access; secrets must be managed securely.

### Q: What happens internally?
> level: Intermediate | type: Scenario-based

Entra ID issues tokens to identities with assigned roles; prefer managed identities or workload federation where supported.

### Q: Describe a production use case and a risk.
> level: Advanced | type: Scenario-based

Use case: Let a deployment pipeline authenticate without a human password. Risk: Granting Contributor at subscription scope when narrower data access suffices.

## Check Your Understanding

<details>
<summary>What is the key production risk for service principals and secrets?</summary>

**Answer:** Granting Contributor at subscription scope when narrower data access suffices.

</details>

## Practice

1. Sketch the data or control flow for service principals and secrets.
2. Explain how you would test this scenario: Let a deployment pipeline authenticate without a human password.

## Summary

- Service principals are application identities used for automation and resource access; secrets must be managed securely.
- Entra ID issues tokens to identities with assigned roles; prefer managed identities or workload federation where supported.
- Avoid: Granting Contributor at subscription scope when narrower data access suffices.
