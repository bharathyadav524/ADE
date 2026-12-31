---
id: c01-t078
title: "What is UDP?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, udp]
objectives:
  - "Define UDP."
  - "Explain when speed beats reliability."
  - "Compare TCP and UDP."
prerequisites: [c01-t077]
related: [c01-t079]
glossary:
  - term: "UDP"
    definition: "User Datagram Protocol: a connectionless transport protocol that sends datagrams without delivery guarantees."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is UDP?**

## Technical Definition

**UDP (User Datagram Protocol)** is a **connectionless** transport protocol that sends independent messages called **datagrams** with minimal overhead (an 8-byte header). It provides **no handshake, no acknowledgements, no ordering and no retransmission** — only port numbers and a checksum. Applications that need speed or handle loss themselves use it: DNS, DHCP, VoIP, video calls, online gaming and **QUIC/HTTP/3**.

## Simple Explanation

UDP is like shouting announcements: quick, no waiting for replies. If someone misses a word, nobody repeats it — fine for live video, not fine for bank transfers.

## Why It Matters

DNS queries use UDP 53, so a firewall blocking UDP breaks name resolution. Syslog and some metrics/telemetry use UDP. HTTP/3 runs over QUIC, which is built on UDP and adds its own reliability.

## How It Works Internally

1. The sender wraps data in a datagram with source/destination ports.
2. It is sent immediately — no connection setup.
3. Each datagram travels independently and may be lost, duplicated or reordered.
4. The application decides whether to ignore loss (video) or retry (DNS client).

## Visual Explanation

![TCP vs UDP](images/courses/c01/tcp-vs-udp.svg "TCP vs UDP")

## Practical Implementation

Try it yourself:

```python
import socket

receiver = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
receiver.bind(("127.0.0.1", 0))
sender = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)

for i in range(3):
    sender.sendto(f"reading-{i}".encode(), receiver.getsockname())   # no connect, no handshake

receiver.settimeout(1)
for _ in range(3):
    data, addr = receiver.recvfrom(1024)
    print("Got datagram:", data.decode())
sender.close(); receiver.close()
```

## Expected Output

```output
Got datagram: reading-0
Got datagram: reading-1
Got datagram: reading-2
```

On the local loopback all datagrams arrive. On a real network some could be lost or reordered, and UDP would not notice.

## Comparisons

| TCP | UDP |
|---|---|
| Connection-oriented | Connectionless |
| Reliable, ordered | Best effort |
| Higher overhead (20+ byte header, handshake) | Low overhead (8-byte header) |
| HTTP/1.1–2, SQL, SSH | DNS, DHCP, VoIP, video, QUIC |

## Common Mistakes

- Allowing only TCP 53 in firewalls; DNS needs UDP 53 too.
- Using UDP for data that must not be lost without adding application-level checks.
- Thinking UDP is "unreliable" means "bad" — it is a deliberate trade-off.

## Interview Questions

### Q: What is UDP?
> level: Basic | type: Definition | exp: Fresher

A connectionless transport protocol that sends datagrams with minimal overhead and no guarantees of delivery, order or duplication protection.

### Q: When would you choose UDP over TCP?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

When low latency matters more than perfect delivery or the application handles loss itself: live video/voice, gaming, DNS queries, telemetry, and QUIC-based HTTP/3.

### Q: Why does DNS use UDP?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Queries and answers are small, so one request and one reply is faster without a handshake. If no reply comes, the client simply retries. DNS switches to TCP for large responses and zone transfers.

## Practice

1. Send 100 UDP datagrams locally and count how many arrive.
2. List three apps on your phone that likely use UDP.

## Summary

- UDP = **fast, connectionless, no guarantees**.
- Used by DNS, DHCP, streaming, QUIC.
- Choose by need: reliability (TCP) or speed (UDP).
