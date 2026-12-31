---
id: c01-t072
title: "What is IPv6?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, ipv6]
objectives:
  - "Describe IPv6 format and shortening rules."
  - "Know key IPv6 address types."
  - "Compare with IPv4."
prerequisites: [c01-t071]
related: [c01-t073]
glossary:
  - term: "IPv6"
    definition: "Internet Protocol version 6: 128-bit addresses written as eight groups of hexadecimal."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is IPv6?**

## Technical Definition

**IPv6** uses **128-bit addresses** written as **eight groups of four hexadecimal digits** separated by colons, e.g. `2001:0db8:0000:0000:0000:ff00:0042:8329`. Leading zeros in a group can be dropped and one run of zero groups can be replaced by `::` → `2001:db8::ff00:42:8329`. It provides about 3.4 × 10³⁸ addresses, removes the need for NAT, and supports auto-configuration (SLAAC).

## Simple Explanation

IPv6 makes the address book so big that every device on Earth can have its own public address, many times over.

## Why It Matters

Mobile networks and many ISPs already use IPv6, and Azure supports dual-stack (IPv4 + IPv6) VNets. You must recognize IPv6 in logs and firewall rules — a service listening only on IPv4 may not be reachable from an IPv6 client.

## How It Works Internally

1. The first 64 bits are usually the network prefix, the last 64 the interface ID.
2. Devices can auto-configure addresses from router advertisements (SLAAC) or use DHCPv6.
3. Key types: global unicast (`2000::/3`), link-local (`fe80::/10`), loopback `::1`.
4. IPv6 uses Neighbor Discovery instead of ARP.

## Visual Explanation

![Parts of an IPv6 address](images/courses/c01/ipv6-format.svg "Parts of an IPv6 address")

## Practical Implementation

Try it yourself:

```python
import ipaddress

a = ipaddress.IPv6Address("2001:0db8:0000:0000:0000:ff00:0042:8329")
print("Compressed:", a.compressed)
print("Exploded  :", a.exploded)
print("Loopback ::1 ->", ipaddress.ip_address("::1").is_loopback)
print("fe80::1 link-local ->", ipaddress.ip_address("fe80::1").is_link_local)
print("Addresses in one /64:", f"{2**64:,}")
```

## Expected Output

```output
Compressed: 2001:db8::ff00:42:8329
Exploded  : 2001:0db8:0000:0000:0000:ff00:0042:8329
Loopback ::1 -> True
fe80::1 link-local -> True
Addresses in one /64: 18,446,744,073,709,551,616
```

## Comparisons

| Feature | IPv4 | IPv6 |
|---|---|---|
| Size | 32-bit | 128-bit |
| Notation | `192.168.1.1` | `2001:db8::1` |
| Loopback | `127.0.0.1` | `::1` |
| Address resolution | ARP | Neighbor Discovery |
| NAT | Common | Not needed |

## Common Mistakes

- Using `::` twice in one address (invalid — ambiguous).
- Firewall rules only for IPv4 while the service is reachable on IPv6.
- Assuming IPv6 is automatically more secure.

## Interview Questions

### Q: What is IPv6?
> level: Basic | type: Definition | exp: Fresher

Internet Protocol version 6 with 128-bit addresses in hexadecimal groups, designed to replace IPv4 and provide a vastly larger address space.

### Q: How do you shorten an IPv6 address?
> level: Basic | type: Conceptual | exp: Fresher

Drop leading zeros in each group and replace one consecutive run of all-zero groups with `::`. Example: 2001:0db8:0000:0000:0000:0000:0000:0001 → 2001:db8::1.

### Q: Why does IPv6 not need NAT?
> level: Intermediate | type: Conceptual | exp: 1–2 years

The address space is large enough to give every device a globally unique address. Security is provided by firewalls, not by hiding addresses behind NAT.

## Practice

1. Expand `fe80::1` fully.
2. Check whether your laptop has an IPv6 address.

## Summary

- IPv6 = **128-bit hex addresses**.
- `::` compresses zeros once.
- No NAT needed; dual-stack is common.
