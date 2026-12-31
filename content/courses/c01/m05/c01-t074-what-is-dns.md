---
id: c01-t074
title: "What is DNS?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, dns]
objectives:
  - "Define DNS and record types."
  - "Trace a DNS lookup."
  - "Troubleshoot DNS issues."
prerequisites: [c01-t073]
related: [c01-t075]
glossary:
  - term: "DNS"
    definition: "Domain Name System: the distributed directory that translates domain names into IP addresses."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is DNS?**

## Technical Definition

**DNS (Domain Name System)** is a distributed, hierarchical system that translates human-readable **domain names** (`www.example.com`) into **IP addresses**. Data is stored as **records**: `A` (IPv4), `AAAA` (IPv6), `CNAME` (alias), `MX` (mail), `TXT` (verification/SPF), `NS` (name servers). Each record has a **TTL** that controls caching. DNS mainly uses **UDP port 53** (TCP for large responses).

## Simple Explanation

DNS is the phone contacts app of the Internet: you tap a name, it finds the number (IP address).

## Why It Matters

"It's always DNS" is a real joke in operations. **Azure Private Endpoints** depend on private DNS zones (`privatelink.blob.core.windows.net`); if DNS returns the public IP instead of the private one, ADF/Databricks connections fail or are blocked.

## How It Works Internally

1. The OS checks its cache and the `hosts` file.
2. It asks a **recursive resolver** (ISP, corporate DNS, 8.8.8.8, Azure DNS 168.63.129.16).
3. The resolver asks a **root** server, then the **TLD** server (.com), then the domain's **authoritative** server.
4. The answer (e.g. A record) is returned and cached for its TTL.
5. The application connects to the IP.

## Visual Explanation

![Recursive DNS resolution](images/courses/c01/dns-resolution.svg "Recursive DNS resolution")

## Practical Implementation

Try it yourself:

```python
import socket

print("localhost ->", socket.gethostbyname("localhost"))

records = {"www.shop.example": ("CNAME", "shop-app.azurewebsites.net"),
           "shop-app.azurewebsites.net": ("A", "20.40.1.10")}
name = "www.shop.example"
while True:
    rtype, value = records[name]
    print(f"{name} {rtype} {value}")
    if rtype == "A": break
    name = value
```

## Expected Output

```output
localhost -> 127.0.0.1
www.shop.example CNAME shop-app.azurewebsites.net
shop-app.azurewebsites.net A 20.40.1.10
```

The second part simulates following a CNAME alias to the final A record, exactly what resolvers do.

## Comparisons

| Record | Purpose | Example |
|---|---|---|
| A | Name → IPv4 | `app → 20.40.1.10` |
| AAAA | Name → IPv6 | `app → 2001:db8::5` |
| CNAME | Alias to another name | `www → app.azurewebsites.net` |
| MX | Mail server | `example.com → mail.example.com` |
| TXT | Text (verification, SPF) | domain ownership proof |

## Common Mistakes

- Changing DNS and expecting instant effect — old answers stay cached until TTL expires.
- Private endpoints without linked private DNS zones.
- Editing the `hosts` file for testing and forgetting to remove it.

## Interview Questions

### Q: What is DNS?
> level: Basic | type: Definition | exp: Fresher

The Domain Name System translates domain names into IP addresses using a distributed hierarchy of servers and cached records.

### Q: Explain what happens during a DNS lookup.
> level: Intermediate | type: Internal working | exp: 1–2 years

The client checks local cache, then asks a recursive resolver. If not cached, the resolver queries a root server, then the TLD server, then the authoritative server, returns the record to the client and caches it for the TTL.

### Q: A Databricks job fails to reach a storage account after a private endpoint was added. What do you check?
> level: Advanced | type: Troubleshooting | exp: 3–4 years

Run `nslookup <account>.dfs.core.windows.net` from the cluster: it should resolve to a private IP via a privatelink CNAME. If it returns a public IP, the private DNS zone is missing or not linked to the VNet (or custom DNS is not forwarding to Azure DNS). Also check NSG/firewall rules.

## Practice

1. Run `nslookup microsoft.com` and identify the record types.
2. Find the TTL of a record with `nslookup -debug` or `dig`.

## Summary

- DNS = **names → IP addresses**.
- Root → TLD → authoritative; cached by TTL.
- Private endpoints depend on correct DNS.
