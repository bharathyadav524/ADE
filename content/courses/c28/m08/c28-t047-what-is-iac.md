---
id: c28-t047
title: "What is IaC?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-30
tags: [azure-cloud, what-is-iac]
objectives:
  - "Explain What is IaC? in an interview."
  - "Use the concept in an Azure AI/data solution."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 28 review draft.
---
## Interview Question

**What is IaC?**

## Short Interview Definition

Infrastructure as Code declares cloud resources in version-controlled files so deployments are repeatable.

## Technical Definition

A tool compares desired configuration with deployed state and creates/updates resources idempotently where supported.

## Detailed Explanation

Infrastructure as Code declares cloud resources in version-controlled files so deployments are repeatable.

**Internal operation:** A tool compares desired configuration with deployed state and creates/updates resources idempotently where supported.

**Practical scenario:** Provision dev/test/prod networks with reviewed pull requests.

## Simple Explanation

For a beginner, what is iac? is one building block in an Azure environment. It connects configuration, security and a useful business outcome.

## Why It Matters

Provision dev/test/prod networks with reviewed pull requests.

## How It Works Internally

1. Choose the correct Azure scope, region and resource or identity.
2. A tool compares desired configuration with deployed state and creates/updates resources idempotently where supported.
3. Apply least privilege and validate connectivity or configuration.
4. Monitor health, cost and security after deployment.

## Visual Explanation

Concept map for **What is IaC?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Cloud Fundamentals<br/>module: Infrastructure as Code"] --> T(["What is IaC?"])
  T --> D["What it is<br/>A tool compares desired<br/>configuration with deployed state<br/>and creates/updates resources<br/>idempotently where supported."]
  T --> W["Why it matters<br/>Provision dev/test/prod networks<br/>with reviewed pull requests."]
  D --> E["Real example<br/>Provision dev/test/prod networks<br/>with reviewed pull requests."]
  D --> M["Watch out<br/>Manual portal changes causing<br/>environment drift."]
```

## Real-World Example

Provision dev/test/prod networks with reviewed pull requests.

## Common Mistakes

- Manual portal changes causing environment drift.
- Deploying without least privilege, tags or monitoring.

## Troubleshooting

If this Azure configuration fails, check the subscription/tenant context, permissions, region/SKU availability and diagnostic logs. **Specific risk:** Manual portal changes causing environment drift. Compare deployed resource properties with the intended configuration.

## Interview Questions

### Q: What is IaC??
> level: Basic | type: Definition

Infrastructure as Code declares cloud resources in version-controlled files so deployments are repeatable.

### Q: How does it work?
> level: Intermediate | type: Definition

A tool compares desired configuration with deployed state and creates/updates resources idempotently where supported.

### Q: Give a real Azure scenario and risk.
> level: Advanced | type: Scenario-based

Provision dev/test/prod networks with reviewed pull requests. Avoid: Manual portal changes causing environment drift.

## Check Your Understanding

<details>
<summary>What is one important mistake with what is iac??</summary>

**Answer:** Manual portal changes causing environment drift.

</details>

## Practice

1. Sketch the deployment or access flow for what is iac?.
2. Explain how you would test: Provision dev/test/prod networks with reviewed pull requests.

## Summary

- Infrastructure as Code declares cloud resources in version-controlled files so deployments are repeatable.
- A tool compares desired configuration with deployed state and creates/updates resources idempotently where supported.
- **Watch out:** Manual portal changes causing environment drift.
