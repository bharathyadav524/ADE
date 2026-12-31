---
id: c01-t142
title: "What is IaaS?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [cloud, iaas]
objectives:
  - "Define IaaS."
  - "Know what you manage in IaaS."
  - "Name IaaS services and use cases."
prerequisites: [c01-t141]
related: [c01-t143]
glossary:
  - term: "IaaS"
    definition: "Infrastructure as a Service: renting virtualized compute, storage and networking while managing the OS and software yourself."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is IaaS?**

## Technical Definition

**IaaS (Infrastructure as a Service)** is a cloud service model where the provider supplies **virtualized infrastructure — compute (VMs), storage (disks, blobs) and networking (VNets, load balancers, public IPs)** — on demand, while **you manage the operating system, middleware, runtime, applications and data**. Examples: Azure Virtual Machines, Managed Disks, Virtual Network; AWS EC2; Google Compute Engine.

## Simple Explanation

IaaS is renting an empty, fully-wired flat: walls, electricity and water are provided; you bring the furniture, decorate, clean and maintain it.

## Why It Matters

Lift-and-shift migrations land on IaaS first. Data teams use IaaS for SHIR/gateway VMs, SQL Server on VMs, custom software and full-control environments — accepting the effort of patching and managing them.

## How It Works Internally

1. Provision VMs, disks and networks through portal/IaC.
2. Install and configure OS settings and software.
3. Patch, secure, back up and monitor the OS and apps.
4. Scale by resizing VMs or adding VMs to scale sets.
5. Pay per second/hour for compute and per GB for storage.

## Visual Explanation

![What you manage in IaaS](images/courses/c01/iaas-paas-saas.svg "What you manage in IaaS")

## Practical Implementation

Try it yourself:

```python
layers = ["Data & access", "Application", "Runtime", "Operating system", "Virtualization", "Hardware", "Data center"]
iaas_customer = set(layers[:4])

print("In IaaS you manage:")
for l in layers:
    print(f"  {'YOU     ' if l in iaas_customer else 'PROVIDER'}  {l}")
```

## Expected Output

```output
In IaaS you manage:
  YOU       Data & access
  YOU       Application
  YOU       Runtime
  YOU       Operating system
  PROVIDER  Virtualization
  PROVIDER  Hardware
  PROVIDER  Data center
```

## Comparisons

| IaaS pros | IaaS cons |
|---|---|
| Full control of OS and software | You patch, secure, back up |
| Easy lift-and-shift | More operational effort |
| Any software can run | Less built-in scaling/HA |

## Common Mistakes

- Forgetting OS patching and antivirus.
- Assuming VM disks are backed up automatically — configure Azure Backup.
- Using IaaS when a managed PaaS would remove most of the work.

## Interview Questions

### Q: What is IaaS?
> level: Basic | type: Definition | exp: Fresher

Infrastructure as a Service: the provider offers virtualized compute, storage and networking on demand, and the customer manages the OS, middleware, apps and data. Example: Azure VMs.

### Q: Give data engineering use cases for IaaS.
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Self-hosted integration runtime, on-premises data gateway, SQL Server on Azure VM for unsupported features, legacy ETL tools like SSIS servers or Informatica, and jump boxes.

### Q: What is the customer responsible for in IaaS?
> level: Intermediate | type: Conceptual | exp: 1–2 years

OS configuration and patching, installed software, runtime, applications, data, identities and access, network security rules, backups and monitoring.

## Practice

1. Map one on-prem server you know to an Azure VM size.
2. List patching steps for a Windows VM.

## Summary

- IaaS = **rent infrastructure, manage the OS yourself**.
- Max control, max responsibility.
- Good for lift-and-shift and special software.
