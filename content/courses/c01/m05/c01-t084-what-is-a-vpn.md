---
id: c01-t084
title: "What is a VPN?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, vpn, security]
objectives:
  - "Define a VPN."
  - "Compare point-to-site and site-to-site."
  - "Know VPN protocols and limits."
prerequisites: [c01-t083]
related: [c01-t085]
glossary:
  - term: "VPN"
    definition: "Virtual Private Network: an encrypted tunnel over a public network connecting a device or site to a private network."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a VPN?**

## Technical Definition

A **VPN (Virtual Private Network)** creates an **encrypted tunnel** over a public network (usually the Internet) so that a device or whole site can communicate with a **private network** as if directly connected. Types: **remote-access / point-to-site** (one user → network) and **site-to-site** (office network ↔ office or cloud VNet). Common protocols: **IPsec/IKEv2**, **SSL/TLS VPN** (OpenVPN), **WireGuard**.

## Simple Explanation

A VPN is a private, sealed tunnel through a public road. Others can see a vehicle moving, but not what is inside or exactly where it goes in the company.

## Why It Matters

Hybrid data platforms often connect on-premises databases to Azure with a **site-to-site VPN** (Azure VPN Gateway). Engineers working from home use VPN to reach on-prem SQL Servers. Overlapping IP ranges and MTU issues are classic VPN troubleshooting topics.

## How It Works Internally

1. The VPN client/gateway authenticates the other side (certificates, keys, credentials).
2. Both sides negotiate encryption keys (IKE for IPsec).
3. Original packets are **encrypted and encapsulated** inside new packets addressed to the VPN gateway.
4. The gateway decrypts and forwards them into the private network.
5. Routes decide which traffic goes through the tunnel (full vs split tunnel).

## Visual Explanation

![Traffic through a VPN tunnel](images/courses/c01/vpn-tunnel.svg "Traffic through a VPN tunnel")

## Practical Implementation

Try it yourself:

```python
import ipaddress

tunnel_routes = [ipaddress.ip_network("10.0.0.0/16"), ipaddress.ip_network("172.16.0.0/20")]

def route(dest):
    ip = ipaddress.ip_address(dest)
    return "VPN tunnel" if any(ip in n for n in tunnel_routes) else "normal Internet"

for d in ["10.0.4.20", "172.16.3.3", "20.50.1.1"]:
    print(f"{d:12} -> {route(d)}")
```

## Expected Output

```output
10.0.4.20    -> VPN tunnel
172.16.3.3   -> VPN tunnel
20.50.1.1    -> normal Internet
```

This is **split tunnelling**: only company ranges go through the VPN; other traffic uses the normal Internet. A full tunnel would send everything through the VPN.

## Comparisons

| Point-to-site | Site-to-site |
|---|---|
| One device ↔ network | Whole network ↔ network |
| VPN client on laptop | VPN devices/gateways at both ends |
| Remote workers | Office/data center ↔ Azure VNet |

## Common Mistakes

- Overlapping address spaces on the two sides — routes cannot work.
- Assuming a VPN gives anonymity or protection against malware.
- Expecting VPN bandwidth to match a private circuit like ExpressRoute.

## Interview Questions

### Q: What is a VPN?
> level: Basic | type: Definition | exp: Fresher

A Virtual Private Network creates an encrypted tunnel over a public network so a device or site can securely access a private network.

### Q: What is the difference between point-to-site and site-to-site VPN?
> level: Basic | type: Comparison | exp: Fresher

Point-to-site connects an individual device to a network using a VPN client. Site-to-site permanently connects two networks through VPN gateways at each end.

### Q: How would you connect on-premises SQL Server to Azure Data Factory?
> level: Intermediate | type: Architecture | exp: 1–2 years

Install a self-hosted integration runtime inside the on-premises network (outbound HTTPS only), or connect networks with site-to-site VPN/ExpressRoute and use a self-hosted or managed VNet IR. The SHIR approach needs no inbound firewall openings.

## Practice

1. Check whether your company VPN uses split tunnelling (`route print`).
2. List the pros and cons of VPN vs ExpressRoute.

## Summary

- VPN = **encrypted tunnel** to a private network.
- Point-to-site vs site-to-site.
- Watch for overlapping IPs and routing.
