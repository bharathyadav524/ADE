---
id: c28-t005
title: "Azure portal, CLI and PowerShell"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-30
tags: [azure-cloud, azure-portal-cli-and-powershell]
objectives:
  - "Explain Azure portal, CLI and PowerShell in an interview."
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

**Azure portal, CLI and PowerShell**

## Short Interview Definition

Azure portal is the web UI, Azure CLI is a cross-platform command tool, and Azure PowerShell is a PowerShell module for automation.

## Technical Definition

All use Azure APIs and ARM permissions; scripts support repeatable deployments and auditing.

## Detailed Explanation

Azure portal is the web UI, Azure CLI is a cross-platform command tool, and Azure PowerShell is a PowerShell module for automation.

**Internal operation:** All use Azure APIs and ARM permissions; scripts support repeatable deployments and auditing.

**Practical scenario:** Create a resource group with az group create in a CI pipeline.

## Simple Explanation

For a beginner, azure portal, cli and powershell is one building block in an Azure environment. It connects configuration, security and a useful business outcome.

## Why It Matters

Create a resource group with az group create in a CI pipeline.

## How It Works Internally

1. Choose the correct Azure scope, region and resource or identity.
2. All use Azure APIs and ARM permissions; scripts support repeatable deployments and auditing.
3. Apply least privilege and validate connectivity or configuration.
4. Monitor health, cost and security after deployment.

## Visual Explanation

Concept map for **Azure portal, CLI and PowerShell**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Cloud Fundamentals<br/>module: Azure Basics"] --> T(["Azure portal, CLI and<br/>PowerShell"])
  T --> D["What it is<br/>All use Azure APIs and ARM<br/>permissions, scripts support<br/>repeatable deployments and<br/>auditing."]
  T --> W["Why it matters<br/>Create a resource group with az<br/>group create in a CI pipeline."]
  D --> E["Real example<br/>Create a resource group with az<br/>group create in a CI pipeline."]
  D --> M["Watch out<br/>Changing production manually with<br/>no change history."]
```

## Real-World Example

Create a resource group with az group create in a CI pipeline.

## Platform Syntax Reference

```powershell
az group create --name rg-ai-dev --location centralindia
Get-AzResourceGroup -Name rg-ai-dev
```

**Not executed:** Adapt names, scopes, CLI/tool versions and credentials before running.

## Common Mistakes

- Changing production manually with no change history.
- Deploying without least privilege, tags or monitoring.

## Troubleshooting

If this Azure configuration fails, check the subscription/tenant context, permissions, region/SKU availability and diagnostic logs. **Specific risk:** Changing production manually with no change history. Compare deployed resource properties with the intended configuration.

## Interview Questions

### Q: Azure portal, CLI and PowerShell?
> level: Basic | type: Definition

Azure portal is the web UI, Azure CLI is a cross-platform command tool, and Azure PowerShell is a PowerShell module for automation.

### Q: How does it work?
> level: Intermediate | type: Definition

All use Azure APIs and ARM permissions; scripts support repeatable deployments and auditing.

### Q: Give a real Azure scenario and risk.
> level: Advanced | type: Scenario-based

Create a resource group with az group create in a CI pipeline. Avoid: Changing production manually with no change history.

## Check Your Understanding

<details>
<summary>What is one important mistake with azure portal, cli and powershell?</summary>

**Answer:** Changing production manually with no change history.

</details>

## Practice

1. Sketch the deployment or access flow for azure portal, cli and powershell.
2. Explain how you would test: Create a resource group with az group create in a CI pipeline.

## Summary

- Azure portal is the web UI, Azure CLI is a cross-platform command tool, and Azure PowerShell is a PowerShell module for automation.
- All use Azure APIs and ARM permissions; scripts support repeatable deployments and auditing.
- **Watch out:** Changing production manually with no change history.
