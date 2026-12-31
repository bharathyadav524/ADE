---
id: c01-t070
title: "What is an IP Address?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, ip-address]
objectives:
  - "Define an IP address."
  - "Distinguish public/private and static/dynamic."
  - "Validate and classify addresses in code."
prerequisites: [c01-t069]
related: [c01-t071]
glossary:
  - term: "IP address"
    definition: "A numeric label assigned to a network interface that identifies it and its network for routing packets."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is an IP Address?**

## Technical Definition

An **IP (Internet Protocol) address** is a numeric identifier assigned to a device's network interface so packets can be **routed** to it. It has a **network part** and a **host part**. Two versions exist: **IPv4** (32-bit, e.g. `192.168.1.20`) and **IPv6** (128-bit, e.g. `2001:db8::1`). Addresses can be **public** (reachable on the Internet) or **private** (inside LANs), and **static** (fixed) or **dynamic** (from DHCP).

## Simple Explanation

An IP address is the postal address of a device. Routers read it like postmen read PIN codes: first the area (network), then the house (host).

## Why It Matters

Firewall rules, Azure NSGs, storage account network rules and database whitelists all use IP addresses or ranges. "Add the ADF integration runtime IP to the SQL firewall" is a very common task.

## How It Works Internally

1. The device gets an IP (manually or via DHCP) along with a subnet mask and gateway.
2. The subnet mask tells it which addresses are on its local network.
3. Packets to local addresses go directly; others go to the gateway.
4. At the Internet edge, **NAT** translates private addresses to a public IP.

## Visual Explanation

![Network part and host part of an IP](images/courses/c01/ip-subnet.svg "Network part and host part of an IP")

## Practical Implementation

Try it yourself:

```python
import ipaddress

for ip in ["192.168.1.20", "8.8.8.8", "127.0.0.1", "2001:db8::1", "300.1.1.1"]:
    try:
        a = ipaddress.ip_address(ip)
        kind = "loopback" if a.is_loopback else "private" if a.is_private else "public"
        print(f"{ip:14} IPv{a.version} {kind}")
    except ValueError:
        print(f"{ip:14} invalid")
```

## Expected Output

```output
192.168.1.20   IPv4 private
8.8.8.8        IPv4 public
127.0.0.1      IPv4 loopback
2001:db8::1    IPv6 private
300.1.1.1      invalid
```

`2001:db8::1` shows as private because the 2001:db8::/32 range is reserved for documentation, not routed on the Internet.

## Comparisons

| Public IP | Private IP |
|---|---|
| Unique on the Internet | Reused in many LANs |
| Assigned by ISP / cloud | Assigned inside the organization |
| Reachable from Internet (if allowed) | Needs NAT to reach Internet |
| 20.x.x.x Azure public IP | 10.x, 172.16–31.x, 192.168.x |

## Common Mistakes

- Whitelisting a dynamic IP that later changes.
- Confusing your laptop's private IP with the public IP the world sees.
- Overlapping private ranges between on-prem and cloud VNets, which blocks VPN routing.

## Interview Questions

### Q: What is an IP address?
> level: Basic | type: Definition | exp: Fresher

A numeric address assigned to a network interface to identify it and route packets to it, e.g., IPv4 192.168.1.20.

### Q: What is NAT?
> level: Intermediate | type: Internal working | exp: 1–2 years

Network Address Translation lets many private-IP devices share one public IP. The router rewrites source addresses/ports on outgoing packets and maps replies back.

### Q: An ADF pipeline cannot reach Azure SQL. How do you troubleshoot IP-related causes?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

Check the SQL server firewall/allowed IPs or private endpoint settings, confirm which IP the integration runtime uses (Azure IR region ranges or self-hosted machine's public IP), verify DNS resolves to the expected public/private IP, and test connectivity from the IR host.

## Practice

1. Find your private IP and your public IP (search "what is my IP").
2. Check if 172.31.5.5 and 172.32.5.5 are private.

## Summary

- IP address = **routable device address**.
- Public vs private; static vs dynamic.
- NAT lets private devices reach the Internet.
