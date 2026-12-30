---
id: c28-t049
title: "Bicep"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-30
tags: [azure-cloud, bicep]
objectives:
  - "Explain Bicep in an interview."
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

**Bicep**

## Short Interview Definition

Bicep is Azure's concise declarative IaC language that compiles to ARM templates.

## Technical Definition

Modules, parameters and resource references enable reusable deployments without manually writing large JSON.

## Detailed Explanation

Bicep is Azure's concise declarative IaC language that compiles to ARM templates.

**Internal operation:** Modules, parameters and resource references enable reusable deployments without manually writing large JSON.

**Practical scenario:** Deploy a data platform with a Bicep module per service.

## Simple Explanation

For a beginner, bicep is one building block in an Azure environment. It connects configuration, security and a useful business outcome.

## Why It Matters

Deploy a data platform with a Bicep module per service.

## How It Works Internally

1. Choose the correct Azure scope, region and resource or identity.
2. Modules, parameters and resource references enable reusable deployments without manually writing large JSON.
3. Apply least privilege and validate connectivity or configuration.
4. Monitor health, cost and security after deployment.

## Visual Explanation

This diagram shows how **Bicep** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  CODE["main.bicep / main.tf in Git"] --> PLAN["what-if / terraform plan"]
  PLAN --> REV["PR review"]
  REV --> APPLY["deploy / apply"]
  APPLY --> AZ["Azure resources"]
  STATE[("state / deployment history")] -.-> APPLY
```

## Real-World Example

Deploy a data platform with a Bicep module per service.

## Platform Syntax Reference

```bicep
param location string = resourceGroup().location
resource storage 'Microsoft.Storage/storageAccounts@2023-01-01' = {
  name: 'stexampleunique123'
  location: location
  sku: { name: 'Standard_LRS' }
  kind: 'StorageV2'
}
```

**Not executed:** Adapt names, scopes, CLI/tool versions and credentials before running.

## Common Mistakes

- Using insecure defaults or exposing secrets as outputs.
- Deploying without least privilege, tags or monitoring.

## Troubleshooting

If this Azure configuration fails, check the subscription/tenant context, permissions, region/SKU availability and diagnostic logs. **Specific risk:** Using insecure defaults or exposing secrets as outputs. Compare deployed resource properties with the intended configuration.

## Interview Questions

### Q: Bicep?
> level: Basic | type: Definition

Bicep is Azure's concise declarative IaC language that compiles to ARM templates.

### Q: How does it work?
> level: Intermediate | type: Definition

Modules, parameters and resource references enable reusable deployments without manually writing large JSON.

### Q: Give a real Azure scenario and risk.
> level: Advanced | type: Scenario-based

Deploy a data platform with a Bicep module per service. Avoid: Using insecure defaults or exposing secrets as outputs.

## Check Your Understanding

<details>
<summary>What is one important mistake with bicep?</summary>

**Answer:** Using insecure defaults or exposing secrets as outputs.

</details>

## Practice

1. Sketch the deployment or access flow for bicep.
2. Explain how you would test: Deploy a data platform with a Bicep module per service.

## Summary

- Bicep is Azure's concise declarative IaC language that compiles to ARM templates.
- Modules, parameters and resource references enable reusable deployments without manually writing large JSON.
- **Watch out:** Using insecure defaults or exposing secrets as outputs.
