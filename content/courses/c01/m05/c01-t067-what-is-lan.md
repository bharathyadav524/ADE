---
id: c01-t067
title: "What is LAN?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, lan]
objectives:
  - "Define a LAN."
  - "Explain Ethernet, Wi-Fi, switches and VLANs."
  - "Know private IP ranges."
prerequisites: [c01-t066]
related: [c01-t068]
glossary:
  - term: "LAN"
    definition: "Local Area Network: a network covering a small area such as a home, office or building."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is LAN?**

## Technical Definition

A **LAN (Local Area Network)** connects devices within a **limited area** — a home, office floor or campus — usually using **Ethernet** (wired) and **Wi-Fi** (wireless) through switches and access points. LANs are high-speed (1–10 Gbps typical wired), low-latency, privately owned, and use **private IP ranges** (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16).

## Simple Explanation

Your office network: laptops, printers and servers on the same floor talking to each other quickly through a switch, without going out to the Internet.

## Why It Matters

On-premises data sources (SQL Server, file shares) live on corporate LANs. Tools like the ADF **self-hosted integration runtime** run inside the LAN to reach them. **VLANs** separate departments for security, which can block traffic you expect to work.

## How It Works Internally

1. Devices connect to a **switch** (cable) or **access point** (Wi-Fi).
2. The switch learns which **MAC address** is on which port and forwards frames only there.
3. **ARP** maps an IP address to a MAC address on the LAN.
4. Traffic for other networks goes to the **default gateway** (router).
5. VLANs split one physical switch into separate logical networks.

## Visual Explanation

![Two office LANs](images/courses/c01/lan-wan-internet.svg "Two office LANs")

## Practical Implementation

Try it yourself:

```python
import ipaddress

for ip in ["192.168.1.20", "10.5.0.7", "172.20.3.4", "8.8.8.8"]:
    a = ipaddress.ip_address(ip)
    print(ip, "-> private (LAN)" if a.is_private else "-> public (Internet)")

lan = ipaddress.ip_network("192.168.1.0/24")
print("Same LAN:", ipaddress.ip_address("192.168.1.77") in lan)
```

## Expected Output

```output
192.168.1.20 -> private (LAN)
10.5.0.7 -> private (LAN)
172.20.3.4 -> private (LAN)
8.8.8.8 -> public (Internet)
Same LAN: True
```

## Comparisons

| LAN | WAN |
|---|---|
| Building / campus | Cities, countries |
| Owned by the organization | Often leased from carriers |
| High speed, low latency | Lower speed, higher latency |
| Ethernet, Wi-Fi | MPLS, SD-WAN, Internet VPN |

## Common Mistakes

- Two devices with the same static IP (IP conflict).
- Expecting a cloud service to reach a LAN server directly without a gateway/VPN.
- Wrong VLAN for a server, so traffic is blocked.

## Interview Questions

### Q: What is a LAN?
> level: Basic | type: Definition | exp: Fresher

A Local Area Network connecting devices in a limited area like an office or home using Ethernet or Wi-Fi, with high speed and private IP addresses.

### Q: What is ARP?
> level: Intermediate | type: Internal working | exp: 1–2 years

Address Resolution Protocol finds the MAC address for an IP address on the same LAN by broadcasting "who has 192.168.1.20?"; the owner replies with its MAC.

### Q: What is a VLAN and why is it used?
> level: Intermediate | type: Conceptual | exp: 1–2 years

A Virtual LAN logically splits a physical switch network into separate broadcast domains (e.g., HR, Finance, Servers). It improves security and reduces broadcast traffic; routing/firewall rules control traffic between VLANs.

## Practice

1. Find your MAC address with `getmac` or `ip link`.
2. List the three private IPv4 ranges.

## Summary

- LAN = **local, fast, private**.
- Switches + MAC addresses; ARP links IP to MAC.
- Gateway for anything outside.
