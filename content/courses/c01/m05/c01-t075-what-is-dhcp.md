---
id: c01-t075
title: "What is DHCP?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, dhcp]
objectives:
  - "Define DHCP."
  - "Explain the DORA process and leases."
  - "Troubleshoot DHCP failures."
prerequisites: [c01-t074]
related: [c01-t076]
glossary:
  - term: "DHCP"
    definition: "Dynamic Host Configuration Protocol: automatically assigns IP addresses and network settings to devices."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is DHCP?**

## Technical Definition

**DHCP (Dynamic Host Configuration Protocol)** automatically gives devices their network configuration — **IP address, subnet mask, default gateway, DNS servers** — for a limited time called a **lease**. It uses the **DORA** exchange (Discover, Offer, Request, Acknowledge) over **UDP ports 67 (server) and 68 (client)**. Servers can also use **reservations** to always give a device the same IP.

## Simple Explanation

DHCP is the reception desk of a network: a new laptop arrives, asks "who am I here?", and gets an address and directions (gateway, DNS) without anyone typing them.

## Why It Matters

In Azure, VNets run DHCP for you — VM IPs come from it, and "static" private IPs are DHCP reservations. On premises, DHCP problems explain why a machine has a 169.254.x.x address and cannot reach the data gateway or database.

## How It Works Internally

1. **Discover** — client broadcasts "any DHCP server?".
2. **Offer** — server offers a free IP and settings.
3. **Request** — client asks for the offered IP.
4. **Acknowledge** — server confirms and starts the lease.
5. Client renews at about 50% of the lease time.

## Visual Explanation

![The DORA exchange](images/courses/c01/dhcp-dora.svg "The DORA exchange")

## Practical Implementation

Try it yourself:

```python
import ipaddress

class DhcpServer:
    def __init__(self, cidr, reserved):
        self.free = [str(h) for h in ipaddress.ip_network(cidr).hosts()][len(reserved):]
        self.leases, self.reservations = {}, reserved
    def request(self, mac):
        if mac in self.reservations: return self.reservations[mac]
        if mac not in self.leases: self.leases[mac] = self.free.pop(0)
        return self.leases[mac]

dhcp = DhcpServer("192.168.1.0/29", {"AA:01": "192.168.1.1"})
for mac in ["AA:01", "BB:02", "CC:03", "BB:02"]:
    print(mac, "->", dhcp.request(mac))
```

## Expected Output

```output
AA:01 -> 192.168.1.1
BB:02 -> 192.168.1.2
CC:03 -> 192.168.1.3
BB:02 -> 192.168.1.2
```

The printer `AA:01` always gets its reserved address; `BB:02` gets the same lease when it asks again.

## Comparisons

| DHCP (dynamic) | Static IP |
|---|---|
| Automatic | Manually configured |
| Lease can change | Never changes |
| Laptops, phones | Servers, printers, gateways (or use reservations) |

## Common Mistakes

- Static IPs set inside the DHCP pool → IP conflicts.
- DHCP pool exhaustion in busy Wi-Fi networks.
- Setting a static IP inside an Azure VM's OS (breaks connectivity) — configure it in Azure instead.

## Interview Questions

### Q: What is DHCP?
> level: Basic | type: Definition | exp: Fresher

A protocol that automatically assigns IP addresses and settings like subnet mask, gateway and DNS to devices for a lease period.

### Q: Explain the DORA process.
> level: Intermediate | type: Internal working | exp: 1–2 years

Discover (client broadcast), Offer (server proposes an IP), Request (client requests it), Acknowledge (server confirms and the lease begins).

### Q: A user gets a 169.254.x.x address. What do you check?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

DHCP failed. Check the cable/Wi-Fi, VLAN assignment, whether the DHCP server/scope is up and not exhausted, DHCP relay configuration across subnets, then run `ipconfig /release` and `ipconfig /renew`.

## Practice

1. Run `ipconfig /all` and find your DHCP server and lease times.
2. Extend the simulator so leases expire.

## Summary

- DHCP = **automatic IP configuration**.
- DORA over UDP 67/68; leases renew.
- Reservations for devices that need fixed IPs.
