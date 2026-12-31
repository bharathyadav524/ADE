---
id: c01-t068
title: "What is WAN?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, wan]
objectives:
  - "Define a WAN."
  - "Know WAN technologies."
  - "Relate WAN to cloud connectivity."
prerequisites: [c01-t067]
related: [c01-t069]
glossary:
  - term: "WAN"
    definition: "Wide Area Network: a network spanning large geographic areas that connects multiple LANs."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is WAN?**

## Technical Definition

A **WAN (Wide Area Network)** connects networks across **large geographic distances** — cities, countries or continents. Organizations build WANs with leased lines, **MPLS**, **SD-WAN**, or **site-to-site VPNs** over the Internet. Cloud private links such as **Azure ExpressRoute** are WAN connections to a cloud provider. The Internet itself is the largest WAN.

## Simple Explanation

If a LAN is the roads inside one campus, a WAN is the highway connecting the Hyderabad campus to the Pune campus.

## Why It Matters

Copying data between on-premises and cloud, or between regions, crosses a WAN. Its bandwidth and latency decide how fast large loads run, and egress costs can be significant. Architects choose between VPN and ExpressRoute based on speed, reliability and security.

## How It Works Internally

1. Each site has a LAN and an edge router.
2. Routers connect over a carrier link or the Internet.
3. A VPN encrypts traffic between sites when the Internet is used.
4. Routing protocols (BGP) exchange which networks are reachable where.

## Visual Explanation

![A WAN link joins two LANs](images/courses/c01/lan-wan-internet.svg "A WAN link joins two LANs")

## Practical Implementation

Try it yourself:

```python
size_gb = 500
for name, mbps, latency_ms in [("Site-to-site VPN", 200, 40), ("ExpressRoute", 1000, 10)]:
    hours = size_gb * 8 * 1000 / mbps / 3600
    print(f"{name:17} {mbps:>5} Mbps -> {hours:5.1f} h for {size_gb} GB | latency {latency_ms} ms")
```

## Expected Output

```output
Site-to-site VPN    200 Mbps ->   5.6 h for 500 GB | latency 40 ms
ExpressRoute       1000 Mbps ->   1.1 h for 500 GB | latency 10 ms
```

Ideal transfer times for 500 GB, ignoring overhead. This kind of estimate decides whether to copy over the network or ship data offline (e.g., Azure Data Box).

## Comparisons

| Site-to-site VPN | Private connection (ExpressRoute / MPLS) |
|---|---|
| Over the public Internet, encrypted | Private circuit via a provider |
| Cheaper, quick to set up | Costlier, takes weeks to provision |
| Variable latency | Predictable bandwidth and latency |

## Common Mistakes

- Underestimating transfer time for initial bulk loads.
- Ignoring data egress charges across regions/clouds.
- Single WAN link with no redundancy.

## Interview Questions

### Q: What is a WAN?
> level: Basic | type: Definition | exp: Fresher

A Wide Area Network that connects LANs over large distances using leased lines, MPLS, SD-WAN or VPNs over the Internet.

### Q: What is the difference between LAN and WAN?
> level: Basic | type: Comparison | exp: Fresher

A LAN covers a small area, is privately owned and fast. A WAN covers large distances, often uses carrier links, and has lower bandwidth and higher latency.

### Q: How would you connect an on-premises data center to Azure?
> level: Intermediate | type: Architecture | exp: 1–2 years

Site-to-site VPN over the Internet for quick, cheaper connectivity, or ExpressRoute for private, high-bandwidth, predictable connectivity. Often both: ExpressRoute primary with VPN as backup.

## Practice

1. Estimate how long 2 TB takes over 100 Mbps.
2. Find out how your office connects to its other sites.

## Summary

- WAN = **long-distance network** joining LANs.
- VPN (cheap, Internet) vs private links (predictable).
- WAN speed and cost shape data movement design.
