---
id: c01-t073
title: "What is a Subnet?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, subnet, cidr]
objectives:
  - "Define subnets and CIDR."
  - "Calculate hosts and ranges."
  - "Plan subnets for a cloud VNet."
prerequisites: [c01-t072]
related: [c01-t074]
glossary:
  - term: "Subnet"
    definition: "A logical subdivision of an IP network defined by a prefix such as /24."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Subnet?**

## Technical Definition

A **subnet** is a smaller logical network carved from a larger IP network. It is defined by a **network address** and a **prefix length** in **CIDR** notation (e.g. `10.0.1.0/24`) or a **subnet mask** (`255.255.255.0`). The prefix says how many bits are the network part; the rest identify hosts. A /24 has 256 addresses (254 usable in traditional networks; **251** in Azure, which reserves 5).

## Simple Explanation

A city (network) is split into colonies (subnets). Every house in a colony shares the colony name; the colony size depends on how many bits you give to houses.

## Why It Matters

In Azure you create a **VNet** (e.g. 10.0.0.0/16) and split it into subnets: one for VMs, one for Databricks (which needs two dedicated subnets), one for private endpoints. Too-small subnets block scaling; overlapping ranges block peering and VPNs.

## How It Works Internally

1. Write the prefix: /24 = 24 network bits, 8 host bits.
2. Addresses = 2^(32 − prefix).
3. First address = network ID, last = broadcast (traditionally not usable).
4. Hosts compare destination with their mask to decide local vs gateway.
5. Bigger prefix number = smaller subnet.

## Visual Explanation

![Network bits vs host bits](images/courses/c01/ip-subnet.svg "Network bits vs host bits")

## Practical Implementation

Try it yourself:

```python
import ipaddress

vnet = ipaddress.ip_network("10.0.0.0/16")
print("VNet size:", f"{vnet.num_addresses:,}")
for i, sub in enumerate(vnet.subnets(new_prefix=24)):
    if i == 3: break
    hosts = list(sub.hosts())
    print(sub, "| mask", sub.netmask, "| usable", hosts[0], "-", hosts[-1], "| Azure usable:", sub.num_addresses - 5)

a = ipaddress.ip_network("10.0.0.0/16"); b = ipaddress.ip_network("10.0.128.0/20")
print("Overlap?", a.overlaps(b))
```

## Expected Output

```output
VNet size: 65,536
10.0.0.0/24 | mask 255.255.255.0 | usable 10.0.0.1 - 10.0.0.254 | Azure usable: 251
10.0.1.0/24 | mask 255.255.255.0 | usable 10.0.1.1 - 10.0.1.254 | Azure usable: 251
10.0.2.0/24 | mask 255.255.255.0 | usable 10.0.2.1 - 10.0.2.254 | Azure usable: 251
Overlap? True
```

## Comparisons

| CIDR | Mask | Addresses |
|---|---|---|
| /16 | 255.255.0.0 | 65,536 |
| /24 | 255.255.255.0 | 256 |
| /26 | 255.255.255.192 | 64 |
| /28 | 255.255.255.240 | 16 |

## Common Mistakes

- Making subnets too small for future scaling (Databricks/AKS need many IPs).
- Overlapping VNet ranges with on-premises networks.
- Forgetting reserved addresses in capacity planning.

## Interview Questions

### Q: What is a subnet?
> level: Basic | type: Definition | exp: Fresher

A smaller logical network created by dividing a larger IP network, defined by a network address and prefix like 10.0.1.0/24.

### Q: How many usable hosts are in a /26?
> level: Intermediate | type: Conceptual | exp: 1–2 years

2^(32−26) = 64 addresses; minus network and broadcast = 62 usable in traditional networks (59 in Azure, which reserves 5).

### Q: How would you plan address space for an Azure data platform?
> level: Advanced | type: Architecture | exp: 3–4 years

Choose a non-overlapping VNet range (e.g., /16) agreed with network teams, then create purpose-specific subnets: Databricks host and container subnets sized for max nodes, a private endpoint subnet, an integration runtime/VM subnet, and spare space for growth. Apply NSGs per subnet.

## Practice

1. Split 192.168.0.0/24 into four /26 subnets.
2. Check whether 10.1.0.0/16 overlaps 10.0.0.0/8.

## Summary

- Subnet = **network split by prefix**.
- Addresses = 2^(32 − prefix).
- Plan sizes and avoid overlaps.
