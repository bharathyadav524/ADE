---
id: c30-t031
title: "Authentication with managed identity"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai, authentication-with-managed-identity]
objectives:
  - "Explain Authentication with managed identity in an interview."
  - "Use the Azure AI capability safely in an application."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 30 review draft.
---
## Interview Question

**Authentication with managed identity**

## Short Interview Definition

Managed identity lets Azure-hosted applications authenticate to supported AI services without storing API keys.

## Technical Definition

DefaultAzureCredential obtains Entra tokens; assign the required Cognitive Services/OpenAI data-plane role and configure network access.

## Detailed Explanation

**Concept:** Managed identity lets Azure-hosted applications authenticate to supported AI services without storing API keys.

**Internal process:** DefaultAzureCredential obtains Entra tokens; assign the required Cognitive Services/OpenAI data-plane role and configure network access.

**When it is useful:** An App Service API calls Azure OpenAI using its managed identity.

**What to verify:** Giving an identity a management Reader role but not the required inference data role.

## Simple Explanation

Managed identity lets Azure-hosted applications authenticate to supported AI services without storing API keys. In everyday terms, the application gives the service an input and receives an output that still needs checking against the real task.

## Why It Matters

An App Service API calls Azure OpenAI using its managed identity.

## How It Works Internally

1. Select the service, model/deployment and region for the task.
2. Authenticate and submit the correct input format.
3. DefaultAzureCredential obtains Entra tokens; assign the required Cognitive Services/OpenAI data-plane role and configure network access.
4. Validate output, handle errors and monitor safety, latency and cost.

## Visual Explanation

This diagram shows how **Authentication with managed identity** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  APP["App Service / ADF / Databricks"] --> MI["managed identity (no secret stored)"]
  MI --> E["Entra ID issues token"]
  E --> KV["Key Vault"]
  E --> ST["Storage"]
  E --> SQL["Azure SQL"]
```

## Real-World Example

An App Service API calls Azure OpenAI using its managed identity.

## Platform Syntax Reference

```python
from azure.identity import DefaultAzureCredential
credential = DefaultAzureCredential()  # assign service-specific data-plane role
```

**Not executed:** Illustrative reference. Adapt API version, deployment, SDK and credentials.

## Common Mistakes

- Giving an identity a management Reader role but not the required inference data role.
- Deploying without an evaluation set, identity controls and cost monitoring.

## Troubleshooting

**Likely issue:** Giving an identity a management Reader role but not the required inference data role.

Check request ID, endpoint, API version, model deployment, role assignments, 429/4xx/5xx responses and service logs. Reproduce with a minimal safe input and compare against an expected labeled result.

## Interview Questions

### Q: Authentication with managed identity?
> level: Basic | type: Definition

Managed identity lets Azure-hosted applications authenticate to supported AI services without storing API keys.

### Q: How does it work internally?
> level: Intermediate | type: Definition

DefaultAzureCredential obtains Entra tokens; assign the required Cognitive Services/OpenAI data-plane role and configure network access.

### Q: Give a production use case and a risk.
> level: Advanced | type: Scenario-based

An App Service API calls Azure OpenAI using its managed identity. **Risk:** Giving an identity a management Reader role but not the required inference data role.

## Check Your Understanding

<details>
<summary>What is the key risk with authentication with managed identity?</summary>

**Answer:** Giving an identity a management Reader role but not the required inference data role.

</details>

## Practice

1. Test token acquisition, role assignment and private endpoint connectivity.
2. Write a test case for latency, correctness and safe failure handling.

## Summary

- Managed identity lets Azure-hosted applications authenticate to supported AI services without storing API keys.
- DefaultAzureCredential obtains Entra tokens; assign the required Cognitive Services/OpenAI data-plane role and configure network access.
- **Avoid:** Giving an identity a management Reader role but not the required inference data role.
