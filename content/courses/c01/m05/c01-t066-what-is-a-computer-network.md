---
id: c01-t066
title: "What is a Computer Network?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, fundamentals]
objectives:
  - "Define a computer network and its components."
  - "Describe how data moves as packets."
  - "Name the main network types."
prerequisites: [c01-t065]
related: [c01-t067]
glossary:
  - term: "Computer network"
    definition: "Two or more devices connected by wired or wireless links to share data and resources using common protocols."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Computer Network?**

## Technical Definition

A **computer network** is a group of two or more devices (**nodes**) connected by wired or wireless **links** that exchange data using agreed **protocols** (TCP/IP). Key components are end devices, **network interface cards (NICs)**, **switches** (connect devices within a network), **routers** (connect networks), and the media (Ethernet cable, Wi-Fi, fibre).

## Simple Explanation

A network is a road system for data. Devices are houses, cables and Wi-Fi are roads, switches are local junctions, routers are highway interchanges, and protocols are the traffic rules.

## Why It Matters

Every data platform is distributed over a network: Spark nodes shuffle data, ADF copies from on-premises SQL through a gateway, apps call APIs. Many "pipeline failures" are really network issues — DNS, firewall, timeouts, bandwidth.

## How It Works Internally

1. An application hands data to the OS network stack.
2. Data is split into **packets**, each with source and destination addresses.
3. The NIC sends frames to the **switch**, which forwards them by **MAC address** within the LAN.
4. For other networks, the **router** forwards packets by **IP address**, hop by hop.
5. The receiver reassembles packets and passes data to the application.

## Visual Explanation

![Networks inside and between sites](images/courses/c01/lan-wan-internet.svg "Networks inside and between sites")

## Practical Implementation

Try it yourself:

```python
import socket, threading

server = socket.socket(); server.bind(("127.0.0.1", 0)); server.listen()
port = server.getsockname()[1]

def serve():
    conn, _ = server.accept()
    msg = conn.recv(1024).decode()
    conn.sendall(f"server got: {msg}".encode()); conn.close()

threading.Thread(target=serve).start()
client = socket.create_connection(("127.0.0.1", port))
client.sendall(b"hello network")
print(client.recv(1024).decode())
client.close(); server.close()
print("Hostname resolves locally:", socket.gethostbyname("localhost"))
```

## Expected Output

```output
server got: hello network
Hostname resolves locally: 127.0.0.1
```

Two programs exchanged data over the loopback network interface — the same API used across real networks.

## Comparisons

| Switch | Router |
|---|---|
| Connects devices in one network (LAN) | Connects different networks |
| Uses MAC addresses (Layer 2) | Uses IP addresses (Layer 3) |
| Office floor | Office ↔ Internet |

## Common Mistakes

- Assuming "the server is down" without checking DNS, firewall and routing.
- Ignoring latency between regions when designing data movement.
- Confusing bandwidth (capacity) with latency (delay).

## Interview Questions

### Q: What is a computer network?
> level: Basic | type: Definition | exp: Fresher

Two or more devices connected by wired or wireless links that share data and resources using common protocols such as TCP/IP.

### Q: What is the difference between a switch and a router?
> level: Basic | type: Comparison | exp: Fresher

A switch connects devices within the same network and forwards frames using MAC addresses. A router connects different networks and forwards packets using IP addresses.

### Q: What is the difference between bandwidth and latency?
> level: Intermediate | type: Comparison | exp: 1–2 years

Bandwidth is how much data can be sent per second (capacity). Latency is how long one piece of data takes to travel (delay). A large file copy depends on bandwidth; many small API calls suffer from latency.

## Practice

1. Run `ipconfig` (Windows) or `ip a` (Linux) and find your IP and gateway.
2. Run `tracert google.com` and count the hops.

## Summary

- Network = **nodes + links + protocols**.
- Switch within a network, router between networks.
- Data travels as packets.
