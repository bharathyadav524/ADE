---
id: c01-t069
title: "What is the Internet?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, internet]
objectives:
  - "Define the Internet."
  - "Explain ISPs, routing and TCP/IP."
  - "Separate the Internet from the Web."
prerequisites: [c01-t068]
related: [c01-t070]
glossary:
  - term: "Internet"
    definition: "A global network of interconnected networks that exchange data using the TCP/IP protocol suite."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is the Internet?**

## Technical Definition

The **Internet** is a **global network of networks**: millions of private, public, academic, business and government networks interconnected through **Internet Service Providers (ISPs)** and exchanging data using the **TCP/IP** protocol suite. No single organization owns it; routing between networks (autonomous systems) is coordinated with **BGP**.

## Simple Explanation

The Internet is the world's highway system made of many companies' roads joined together. The Web (websites) is just one type of traffic on those roads; email, video calls and APIs are others.

## Why It Matters

Cloud services, SaaS sources and APIs are reached over the Internet. Understanding routing, public IPs, DNS and TLS lets you troubleshoot why a pipeline in Azure cannot reach a vendor API, or why traffic should use private endpoints instead.

## How It Works Internally

1. Your device sends packets to your router, then to your ISP.
2. ISPs connect to each other at exchange points and through transit providers.
3. Routers forward packets hop by hop using routing tables learned via BGP.
4. Each packet may take a different path; TCP reassembles them in order.
5. DNS translates names to IP addresses so you never need to remember IPs.

## Visual Explanation

![The Internet connects all networks](images/courses/c01/lan-wan-internet.svg "The Internet connects all networks")

## Practical Implementation

Try it yourself:

```python
from urllib.parse import urlparse

url = "https://learn.example.com:443/courses/ade?lesson=69#top"
u = urlparse(url)
print("Protocol:", u.scheme)
print("Host (needs DNS):", u.hostname)
print("Port:", u.port)
print("Path:", u.path, "| Query:", u.query, "| Fragment:", u.fragment)
```

## Expected Output

```output
Protocol: https
Host (needs DNS): learn.example.com
Port: 443
Path: /courses/ade | Query: lesson=69 | Fragment: top
```

## Comparisons

| Internet | World Wide Web |
|---|---|
| The global network infrastructure | A service running on the Internet |
| TCP/IP, routers, ISPs | Websites, HTTP(S), browsers |
| Also carries email, VoIP, APIs, SSH | Only web pages and resources |

## Common Mistakes

- Using "Internet" and "Web" interchangeably.
- Sending sensitive data over the Internet without TLS.
- Exposing databases to the public Internet instead of private endpoints.

## Interview Questions

### Q: What is the Internet?
> level: Basic | type: Definition | exp: Fresher

A global network of interconnected networks that communicate using the TCP/IP protocol suite through ISPs.

### Q: What is the difference between the Internet and the Web?
> level: Basic | type: Comparison | exp: Fresher

The Internet is the global network infrastructure. The Web is a service on it consisting of web pages accessed with HTTP(S) through browsers.

### Q: What happens to packets between your laptop and a website?
> level: Intermediate | type: Internal working | exp: 1–2 years

They go to your router, your ISP and then hop across routers of other networks chosen by routing tables (BGP between providers) until they reach the destination network. Packets can take different paths; TCP reassembles them.

## Practice

1. Run `tracert` / `traceroute` to a website and count hops.
2. Parse three URLs and print their host and path.

## Summary

- Internet = **network of networks** using TCP/IP.
- ISPs and BGP route traffic globally.
- The Web is just one service on it.
