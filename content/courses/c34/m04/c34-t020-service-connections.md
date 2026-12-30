---
id: c34-t020
title: "Service connections"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, service-connections]
objectives:
  - "Explain Service connections in an interview."
  - "Build a reliable deployment workflow for AI and data."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 34 review draft.
---
## Interview Question

**Service connections**

## Short Interview Definition

A service connection stores or federates identity used by Azure Pipelines to access Azure or external systems.

## Technical Definition

Use workload identity federation and scope to resource group/subscription with least privilege.

## Detailed Explanation

**Meaning:** A service connection stores or federates identity used by Azure Pipelines to access Azure or external systems.

**Execution details:** Use workload identity federation and scope to resource group/subscription with least privilege.

**Production example:** Deploy Bicep resources to a dedicated test resource group.

**Risk:** Using a personal account token or excessive subscription-wide roles.

## Simple Explanation

A service connection stores or federates identity used by Azure Pipelines to access Azure or external systems. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Deploy Bicep resources to a dedicated test resource group. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Use workload identity federation and scope to resource group/subscription with least privilege.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

Concept map for **Service connections**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["DevOps & CI/CD for AI/Data<br/>module: Azure DevOps"] --> T(["Service connections"])
  T --> D["What it is<br/>Use workload identity federation<br/>and scope to resource<br/>group/subscription with least<br/>privilege."]
  T --> W["Why it matters<br/>Deploy Bicep resources to a<br/>dedicated test resource group."]
  D --> E["Real example<br/>Deploy Bicep resources to a<br/>dedicated test resource group."]
  D --> M["Watch out<br/>Using a personal account token or<br/>excessive subscription-wide roles."]
```

## Real-World Example

Deploy Bicep resources to a dedicated test resource group.

## Common Mistakes

- Using a personal account token or excessive subscription-wide roles.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Using a personal account token or excessive subscription-wide roles.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Service connections?
> level: Basic | type: Definition

A service connection stores or federates identity used by Azure Pipelines to access Azure or external systems.

### Q: How does it work?
> level: Intermediate | type: Definition

Use workload identity federation and scope to resource group/subscription with least privilege.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Deploy Bicep resources to a dedicated test resource group. **Risk:** Using a personal account token or excessive subscription-wide roles.

## Check Your Understanding

<details>
<summary>What is a key risk for service connections?</summary>

**Answer:** Using a personal account token or excessive subscription-wide roles.

</details>

## Practice

1. Verify service connection identity and effective RBAC.
2. Define a test, approval and rollback for this change.

## Summary

- A service connection stores or federates identity used by Azure Pipelines to access Azure or external systems.
- Use workload identity federation and scope to resource group/subscription with least privilege.
- **Avoid:** Using a personal account token or excessive subscription-wide roles.
