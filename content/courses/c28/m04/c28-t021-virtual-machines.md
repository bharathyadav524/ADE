---
id: c28-t021
title: "Virtual machines"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-30
tags: [azure-cloud, virtual-machines]
objectives:
  - "Explain Virtual machines in an interview."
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

**Virtual machines**

## Short Interview Definition

Azure virtual machines provide configurable IaaS servers with chosen OS, VM size, disks and network.

## Technical Definition

Azure provisions VM compute; customer manages OS, patches and application software.

## Detailed Explanation

Azure virtual machines provide configurable IaaS servers with chosen OS, VM size, disks and network.

**Internal operation:** Azure provisions VM compute; customer manages OS, patches and application software.

**Practical scenario:** Run a self-hosted integration runtime on a Windows VM.

## Simple Explanation

For a beginner, virtual machines is one building block in an Azure environment. It connects configuration, security and a useful business outcome.

## Why It Matters

Run a self-hosted integration runtime on a Windows VM.

## How It Works Internally

1. Choose the correct Azure scope, region and resource or identity.
2. Azure provisions VM compute; customer manages OS, patches and application software.
3. Apply least privilege and validate connectivity or configuration.
4. Monitor health, cost and security after deployment.

## Visual Explanation

This diagram shows how **Virtual machines** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  subgraph VM["Virtual machines"]
    A1["App"] --> G1["Guest OS"]
    A2["App"] --> G2["Guest OS"]
    G1 --> HV["Hypervisor"]
    G2 --> HV
  end
  subgraph CT["Containers"]
    C1["App + libs"] --> RT["Container runtime"]
    C2["App + libs"] --> RT
    RT --> HOS["Shared host OS kernel"]
  end
  HV --> HW1["Hardware"]
  HOS --> HW2["Hardware"]
```

## Real-World Example

Run a self-hosted integration runtime on a Windows VM.

## Common Mistakes

- Forgetting VM patching, backups and auto-shutdown.
- Deploying without least privilege, tags or monitoring.

## Troubleshooting

If this Azure configuration fails, check the subscription/tenant context, permissions, region/SKU availability and diagnostic logs. **Specific risk:** Forgetting VM patching, backups and auto-shutdown. Compare deployed resource properties with the intended configuration.

## Interview Questions

### Q: Virtual machines?
> level: Basic | type: Definition

Azure virtual machines provide configurable IaaS servers with chosen OS, VM size, disks and network.

### Q: How does it work?
> level: Intermediate | type: Definition

Azure provisions VM compute; customer manages OS, patches and application software.

### Q: Give a real Azure scenario and risk.
> level: Advanced | type: Scenario-based

Run a self-hosted integration runtime on a Windows VM. Avoid: Forgetting VM patching, backups and auto-shutdown.

## Check Your Understanding

<details>
<summary>What is one important mistake with virtual machines?</summary>

**Answer:** Forgetting VM patching, backups and auto-shutdown.

</details>

## Practice

1. Sketch the deployment or access flow for virtual machines.
2. Explain how you would test: Run a self-hosted integration runtime on a Windows VM.

## Summary

- Azure virtual machines provide configurable IaaS servers with chosen OS, VM size, disks and network.
- Azure provisions VM compute; customer manages OS, patches and application software.
- **Watch out:** Forgetting VM patching, backups and auto-shutdown.
