---
id: c01-t150
title: "What is Load Balancing?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [cloud, load-balancing]
objectives:
  - "Define load balancing."
  - "Compare algorithms and L4 vs L7."
  - "Know Azure load-balancing services."
prerequisites: [c01-t149]
related: [c01-t151]
glossary:
  - term: "Load balancer"
    definition: "A component that distributes incoming traffic across multiple healthy servers."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Load Balancing?**

## Technical Definition

**Load balancing** is distributing incoming requests or network traffic **across multiple servers** so no single server is overloaded, improving **performance, scalability and availability**. A **load balancer** uses an **algorithm** (round robin, least connections, weighted, hash/IP affinity) and **health probes** to send traffic only to healthy back ends. **Layer 4** balancers work on TCP/UDP; **Layer 7** balancers understand HTTP (paths, headers, TLS termination, WAF). Azure: **Load Balancer (L4), Application Gateway (L7, regional), Front Door (L7, global), Traffic Manager (DNS-based)**.

## Simple Explanation

At a toll plaza, an attendant directs cars to the shortest open lane and closes broken lanes. That attendant is the load balancer.

## Why It Matters

APIs serving data, web apps and self-hosted IR clusters sit behind load balancers. Data platforms also balance work internally (Spark scheduler, Event Hubs partitions). Understanding health probes explains why an instance gets no traffic.

## How It Works Internally

1. Clients connect to the load balancer's single address (frontend IP/DNS).
2. Health probes check each back end regularly.
3. The algorithm picks a healthy back end for each connection/request.
4. L7 balancers may route by URL path or host and terminate TLS.
5. Session affinity (sticky sessions) can keep a user on one server if needed.

## Visual Explanation

![Load balancer with health probes](images/courses/c01/load-balancer.svg "Load balancer with health probes")

## Practical Implementation

Try it yourself:

```python
import itertools

servers = {"A": True, "B": True, "C": False}          # C failed its health probe
healthy = [s for s, ok in servers.items() if ok]
rr = itertools.cycle(healthy)
print("Round robin:", [next(rr) for _ in range(6)])

active = {"A": 12, "B": 3}
print("Least connections picks:", min(active, key=active.get))

import zlib
for user in ["asha", "ravi", "asha"]:
    print(f"Hash affinity: {user} -> {healthy[zlib.crc32(user.encode()) % len(healthy)]}")
```

## Expected Output

```output
Round robin: ['A', 'B', 'A', 'B', 'A', 'B']
Least connections picks: B
Hash affinity: asha -> A
Hash affinity: ravi -> A
Hash affinity: asha -> A
```

## Comparisons

| Azure service | Layer | Scope | Use |
|---|---|---|---|
| Load Balancer | L4 (TCP/UDP) | Regional | VMs, internal services |
| Application Gateway | L7 (HTTP) | Regional | Web apps, path routing, WAF |
| Front Door | L7 (HTTP) | Global | Global web apps, CDN, WAF |
| Traffic Manager | DNS | Global | Route users to regions |

## Common Mistakes

- Health probe path that always returns 200 even when the app is broken.
- Sticky sessions hiding stateful app design problems.
- Forgetting idle timeout limits for long-running connections.

## Interview Questions

### Q: What is load balancing?
> level: Basic | type: Definition | exp: Fresher

Distributing incoming traffic across multiple servers so none is overloaded, improving performance, scalability and availability, using health checks to avoid failed servers.

### Q: What is the difference between Layer 4 and Layer 7 load balancing?
> level: Intermediate | type: Comparison | exp: 1–2 years

Layer 4 balances by IP/port at the transport layer without reading content (fast, any TCP/UDP). Layer 7 understands HTTP, so it can route by URL path or host, terminate TLS, rewrite headers and apply WAF rules.

### Q: What are common load-balancing algorithms?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Round robin, weighted round robin, least connections, least response time, and hash-based (IP/session affinity) routing.

## Practice

1. Make server C healthy again and rerun round robin.
2. Choose between Application Gateway and Front Door for a global portal.

## Summary

- Load balancer = **spread traffic across healthy servers**.
- Algorithms + health probes.
- L4 vs L7; Azure LB, App Gateway, Front Door.
