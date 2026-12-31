---
id: c01-t071
title: "What is IPv4?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, ipv4]
objectives:
  - "Describe the IPv4 format."
  - "Convert IPv4 to binary."
  - "Explain IPv4 exhaustion."
prerequisites: [c01-t070]
related: [c01-t072]
glossary:
  - term: "IPv4"
    definition: "Internet Protocol version 4: 32-bit addresses written as four decimal octets."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is IPv4?**

## Technical Definition

**IPv4** is version 4 of the Internet Protocol. It uses **32-bit addresses** written in **dotted decimal** as four **octets** (0–255), e.g. `192.168.10.25`, giving about **4.3 billion** (2³²) addresses. Special ranges include private (RFC 1918), loopback `127.0.0.0/8`, and link-local `169.254.0.0/16` (which appears when DHCP fails).

## Simple Explanation

IPv4 is like a 4-part PIN code where each part is 0–255. There are only about 4.3 billion combinations, which is fewer than the number of devices today.

## Why It Matters

Most corporate networks, Azure VNets and firewall rules still use IPv4 and CIDR ranges. Planning VNet address spaces without overlap is a core cloud networking skill.

## How It Works Internally

1. Each octet is 8 bits; four octets = 32 bits.
2. A **subnet mask** or **CIDR prefix** (`/24`) marks network bits.
3. NAT and private ranges extend the limited address space.
4. The IPv4 header carries source/destination address and TTL (decremented at each hop).

## Visual Explanation

![IPv4 address in decimal and binary](images/courses/c01/ip-subnet.svg "IPv4 address in decimal and binary")

## Practical Implementation

Try it yourself:

```python
import ipaddress

ip = ipaddress.IPv4Address("192.168.10.25")
print("Binary:", ".".join(format(int(o), "08b") for o in str(ip).split(".")))
print("As one 32-bit number:", int(ip))
print("Total IPv4 addresses:", f"{2**32:,}")
print("169.254.3.4 is link-local (DHCP failed?):", ipaddress.ip_address("169.254.3.4").is_link_local)
```

## Expected Output

```output
Binary: 11000000.10101000.00001010.00011001
As one 32-bit number: 3232238105
Total IPv4 addresses: 4,294,967,296
169.254.3.4 is link-local (DHCP failed?): True
```

## Comparisons

| IPv4 | IPv6 |
|---|---|
| 32 bits | 128 bits |
| ~4.3 billion addresses | 3.4 × 10³⁸ addresses |
| Dotted decimal `10.0.0.1` | Hexadecimal `2001:db8::1` |
| Relies on NAT | NAT not needed |

## Common Mistakes

- Typing octets above 255.
- Seeing 169.254.x.x and not realizing DHCP failed.
- Forgetting Azure reserves 5 IPs in every subnet.

## Interview Questions

### Q: What is IPv4?
> level: Basic | type: Definition | exp: Fresher

Internet Protocol version 4, using 32-bit addresses written as four decimal octets like 192.168.1.1, giving about 4.3 billion addresses.

### Q: Why did IPv4 addresses run out and how was it managed?
> level: Intermediate | type: Conceptual | exp: 1–2 years

2³² addresses are far fewer than today's devices. NAT with private ranges, CIDR (classless allocation) and moving to IPv6 extended or replaced the space.

### Q: What does an address like 169.254.10.20 indicate?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

An APIPA/link-local address: the device could not get an address from DHCP, so it assigned itself one. Check the DHCP server, cable/Wi-Fi and VLAN.

## Practice

1. Convert 10.20.30.40 to binary.
2. Find the integer value of 8.8.8.8.

## Summary

- IPv4 = **32 bits, 4 octets**.
- ~4.3 billion addresses → NAT and private ranges.
- 169.254.x.x = DHCP problem.
