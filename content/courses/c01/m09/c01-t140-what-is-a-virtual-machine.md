---
id: c01-t140
title: "What is a Virtual Machine?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [cloud, virtual-machine, iaas]
objectives:
  - "Define a VM and its parts."
  - "Size and manage VMs."
  - "Know when to use a VM in data work."
prerequisites: [c01-t139]
related: [c01-t141]
glossary:
  - term: "Virtual machine"
    definition: "A software-defined computer with its own OS, virtual CPU, memory, disks and network, running on a hypervisor."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Virtual Machine?**

## Technical Definition

A **virtual machine (VM)** is a **software-defined computer** that runs its own **operating system and applications** on virtual hardware — **vCPUs, RAM, virtual disks and virtual NICs** — provided by a hypervisor. In Azure, a VM has a **size** (e.g. D4s_v5 = 4 vCPU, 16 GB), an **image** (Windows/Linux), **OS and data disks**, a **NIC in a VNet subnet**, optional public IP and NSG. It is the main **IaaS** building block.

## Simple Explanation

A VM is a rented computer in the cloud. You choose how big it is, which OS it runs, and you can switch it off, resize it or delete it anytime.

## Why It Matters

Data engineers use VMs for the **ADF self-hosted integration runtime**, Power BI gateways, jump boxes, legacy tools and SQL Server on VMs. Databricks clusters are also VMs under the hood. Knowing sizes, disks and cost (deallocate vs stop) matters.

## How It Works Internally

1. You choose image, size, disks, network and authentication.
2. The platform places the VM on a host with capacity.
3. The hypervisor boots the guest OS from the OS disk.
4. The VM gets a private IP from the subnet (and optionally a public IP).
5. You manage the OS: patches, software, security.

## Visual Explanation

![A VM includes its own guest OS](images/courses/c01/vm-vs-container.svg "A VM includes its own guest OS")

## Practical Implementation

Try it yourself:

```python
sizes = {"B2s": (2, 4), "D4s_v5": (4, 16), "E8s_v5": (8, 64)}   # vCPU, GB RAM (illustrative)

def pick(cpu_needed, ram_needed):
    fits = [n for n, (c, r) in sizes.items() if c >= cpu_needed and r >= ram_needed]
    return min(fits, key=lambda n: sizes[n]) if fits else "none - scale out instead"

print("Self-hosted IR (4 vCPU, 8 GB) ->", pick(4, 8))
print("In-memory job (6 vCPU, 48 GB) ->", pick(6, 48))
print("Huge job (32 vCPU, 256 GB)    ->", pick(32, 256))
```

## Expected Output

```output
Self-hosted IR (4 vCPU, 8 GB) -> D4s_v5
In-memory job (6 vCPU, 48 GB) -> E8s_v5
Huge job (32 vCPU, 256 GB)    -> none - scale out instead
```

Size names follow Azure's naming style; real families and prices should be checked in the Azure portal or pricing calculator.

## Comparisons

| Stopped (from inside OS) | Stopped (deallocated) in Azure |
|---|---|
| OS shut down | VM released from host |
| Still billed for compute | Compute billing stops |
| Keeps dynamic public IP | Dynamic public IP released |

## Common Mistakes

- Shutting down from inside Windows and still paying for compute — deallocate from Azure.
- Opening RDP/SSH to the Internet; use Bastion/VPN.
- Not patching VMs — that is your responsibility in IaaS.

## Interview Questions

### Q: What is a virtual machine?
> level: Basic | type: Definition | exp: Fresher

A software-defined computer with its own OS and virtual CPU, memory, disks and network, running on a hypervisor on physical hardware.

### Q: When would you use a VM instead of PaaS in a data platform?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

For software needing OS-level control or not available as PaaS: self-hosted integration runtime, on-prem data gateway, legacy ETL tools, custom agents, or SQL Server features not in Azure SQL Database.

### Q: What are you responsible for when running a VM in Azure?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Under IaaS shared responsibility: the OS (patching, hardening), installed software, data, identities, network rules (NSGs), backup configuration and monitoring. Azure manages physical hardware, hypervisor and data center.

## Practice

1. Look up the vCPU and RAM of a Standard_D8s_v5.
2. Explain deallocate vs stop to a teammate.

## Summary

- VM = **a computer made of software**.
- Size, image, disks, network.
- You manage the OS (IaaS).
