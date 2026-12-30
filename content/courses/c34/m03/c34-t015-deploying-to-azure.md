---
id: c34-t015
title: "Deploying to Azure"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, deploying-to-azure]
objectives:
  - "Explain Deploying to Azure in an interview."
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

**Deploying to Azure**

## Short Interview Definition

GitHub Actions can deploy to Azure using federated identity, Azure CLI and service-specific actions.

## Technical Definition

Workflow authenticates via OIDC, builds artifact, tests, then deploys to App Service/Container Apps/AKS with scoped RBAC.

## Detailed Explanation

**Meaning:** GitHub Actions can deploy to Azure using federated identity, Azure CLI and service-specific actions.

**Execution details:** Workflow authenticates via OIDC, builds artifact, tests, then deploys to App Service/Container Apps/AKS with scoped RBAC.

**Production example:** Push a FastAPI image to ACR and deploy to Container Apps.

**Risk:** Using subscription Owner credentials for routine deployments.

## Simple Explanation

GitHub Actions can deploy to Azure using federated identity, Azure CLI and service-specific actions. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Push a FastAPI image to ACR and deploy to Container Apps. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Workflow authenticates via OIDC, builds artifact, tests, then deploys to App Service/Container Apps/AKS with scoped RBAC.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

Concept map for **Deploying to Azure**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["DevOps & CI/CD for AI/Data<br/>module: GitHub Actions"] --> T(["Deploying to Azure"])
  T --> D["What it is<br/>Workflow authenticates via OIDC,<br/>builds artifact, tests, then<br/>deploys to App Service/Container<br/>Apps/AKS with scoped ..."]
  T --> W["Why it matters<br/>Push a FastAPI image to ACR and<br/>deploy to Container Apps."]
  D --> E["Real example<br/>Push a FastAPI image to ACR and<br/>deploy to Container Apps."]
  D --> M["Watch out<br/>Using subscription Owner<br/>credentials for routine<br/>deployments."]
```

## Real-World Example

Push a FastAPI image to ACR and deploy to Container Apps.

## Platform Syntax Reference

```yaml
permissions:
  id-token: write
  contents: read
steps:
  - uses: azure/login@v2
    with: {client-id: "${{ secrets.AZURE_CLIENT_ID }}", tenant-id: "${{ secrets.AZURE_TENANT_ID }}", subscription-id: "${{ secrets.AZURE_SUBSCRIPTION_ID }}"}
```

**Reference only:** Adapt workflow permissions, versions, secrets and environment names.

## Common Mistakes

- Using subscription Owner credentials for routine deployments.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Using subscription Owner credentials for routine deployments.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Deploying to Azure?
> level: Basic | type: Definition

GitHub Actions can deploy to Azure using federated identity, Azure CLI and service-specific actions.

### Q: How does it work?
> level: Intermediate | type: Definition

Workflow authenticates via OIDC, builds artifact, tests, then deploys to App Service/Container Apps/AKS with scoped RBAC.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Push a FastAPI image to ACR and deploy to Container Apps. **Risk:** Using subscription Owner credentials for routine deployments.

## Check Your Understanding

<details>
<summary>What is a key risk for deploying to azure?</summary>

**Answer:** Using subscription Owner credentials for routine deployments.

</details>

## Practice

1. Plan federated identity and minimal Azure roles.
2. Define a test, approval and rollback for this change.

## Summary

- GitHub Actions can deploy to Azure using federated identity, Azure CLI and service-specific actions.
- Workflow authenticates via OIDC, builds artifact, tests, then deploys to App Service/Container Apps/AKS with scoped RBAC.
- **Avoid:** Using subscription Owner credentials for routine deployments.
