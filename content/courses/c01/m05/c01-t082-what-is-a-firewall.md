---
id: c01-t082
title: "What is a Firewall?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, firewall, security]
objectives:
  - "Define a firewall and its rule model."
  - "Compare network and host firewalls, NSGs and WAFs."
  - "Reason about rule order."
prerequisites: [c01-t081]
related: [c01-t083]
glossary:
  - term: "Firewall"
    definition: "A security system that monitors and filters network traffic based on rules, allowing or denying connections."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Firewall?**

## Technical Definition

A **firewall** is a network security control that **allows or blocks traffic based on rules** — usually matching source/destination IP, port, protocol and direction. Most modern firewalls are **stateful**: they track connections so return traffic is automatically allowed. Types include host firewalls (Windows Defender Firewall), network firewalls (Azure Firewall, Palo Alto), cloud **NSGs**, and **Web Application Firewalls (WAF)** that inspect HTTP content.

## Simple Explanation

A firewall is a security guard with a rule book at the gate: "allow staff to enter on gate 443, allow database visits only from the app building, deny everyone else".

## Why It Matters

Every new data connection needs firewall approvals: ADF IR → SQL Server 1433, Databricks → storage, on-prem gateway → Power BI service. Knowing exactly which source, destination and port to request saves days of back-and-forth with network teams.

## How It Works Internally

1. Traffic arrives at the firewall.
2. Rules are evaluated in order (or by priority); the **first match** decides allow/deny.
3. If nothing matches, the **default rule** applies (usually deny inbound).
4. Stateful tracking lets replies to allowed connections through.
5. Logs record allowed and denied traffic for auditing.

## Visual Explanation

![Firewall rules evaluated top to bottom](images/courses/c01/firewall-rules.svg "Firewall rules evaluated top to bottom")

## Practical Implementation

Try it yourself:

```python
import ipaddress

rules = [
    ("allow", "0.0.0.0/0",   443),
    ("allow", "10.0.2.0/24", 1433),
    ("deny",  "0.0.0.0/0",   None),       # default deny
]

def check(src, port):
    for action, cidr, rport in rules:
        if ipaddress.ip_address(src) in ipaddress.ip_network(cidr) and rport in (None, port):
            return action
    return "deny"

for src, port in [("203.0.113.5", 443), ("10.0.2.15", 1433), ("203.0.113.5", 1433), ("10.0.9.9", 3389)]:
    print(f"{src:12} -> :{port:<5} {check(src, port).upper()}")
```

## Expected Output

```output
203.0.113.5  -> :443   ALLOW
10.0.2.15    -> :1433  ALLOW
203.0.113.5  -> :1433  DENY
10.0.9.9     -> :3389  DENY
```

## Comparisons

| NSG (Azure) | Azure Firewall | WAF |
|---|---|---|
| Subnet/NIC level, L3–L4 | Central, L3–L7, FQDN rules | HTTP layer (L7) |
| IP, port, protocol | Threat intel, NAT, logging | SQL injection, XSS rules |
| Free, basic | Managed service, paid | On App Gateway / Front Door |

## Common Mistakes

- Opening "any → any" to make something work quickly and never closing it.
- Fixing the OS firewall but forgetting the cloud NSG (or the reverse).
- Wrong rule priority: a broad deny above a specific allow.

## Interview Questions

### Q: What is a firewall?
> level: Basic | type: Definition | exp: Fresher

A security system that filters network traffic using rules based on IP, port, protocol and direction, allowing or blocking connections.

### Q: What is the difference between a stateful and stateless firewall?
> level: Intermediate | type: Comparison | exp: 1–2 years

A stateful firewall tracks connections and automatically allows return traffic for permitted sessions. A stateless firewall checks every packet independently, so return traffic needs its own rules.

### Q: What information do you give the network team to open access for a pipeline?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Source (IR/VM IP or subnet), destination (host/FQDN and IP), port and protocol (e.g., TCP 1433), direction, business reason, environment and duration. Prefer specific ranges and private endpoints over public access.

## Practice

1. Add a rule allowing SSH only from 10.0.5.0/24 and test it.
2. Find Windows firewall rules with `Get-NetFirewallRule | select -First 5`.

## Summary

- Firewall = **rule-based traffic filter**.
- First match wins; default deny.
- NSG, Azure Firewall and WAF work at different layers.
