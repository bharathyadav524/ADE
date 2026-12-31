---
id: c01-t077
title: "What is TCP?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, tcp]
objectives:
  - "Define TCP and its guarantees."
  - "Explain the three-way handshake."
  - "Interpret common TCP errors."
prerequisites: [c01-t076]
related: [c01-t078]
glossary:
  - term: "TCP"
    definition: "Transmission Control Protocol: a connection-oriented protocol providing reliable, ordered delivery."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is TCP?**

## Technical Definition

**TCP (Transmission Control Protocol)** is a **connection-oriented** transport protocol that provides **reliable, ordered, error-checked** delivery of a byte stream. It establishes a connection with a **three-way handshake (SYN, SYN-ACK, ACK)**, numbers bytes with **sequence numbers**, uses **acknowledgements and retransmission** for lost data, and applies **flow control** and **congestion control**. HTTP/1.1, HTTP/2, SQL, SSH and SMTP run on TCP.

## Simple Explanation

TCP is registered post with tracking: a connection is set up first, every packet is numbered and acknowledged, and anything lost is sent again.

## Why It Matters

Database connections, API calls and file copies use TCP. Errors such as **connection refused** (nothing listening), **connection timed out** (blocked or unreachable) and **connection reset** (closed abruptly) each point to different root causes.

## How It Works Internally

1. Client sends **SYN**; server replies **SYN-ACK**; client sends **ACK** — connection open.
2. Data is split into segments with sequence numbers.
3. The receiver acknowledges received bytes; missing ones are retransmitted.
4. A window limits how much unacknowledged data is in flight (flow control).
5. Connection closes with **FIN/ACK** (or abruptly with **RST**).

## Visual Explanation

![TCP handshake and reliable delivery](images/courses/c01/tcp-handshake.svg "TCP handshake and reliable delivery")

## Practical Implementation

Try it yourself:

```python
import socket

s = socket.socket()
s.bind(("127.0.0.1", 0)); free_port = s.getsockname()[1]; s.close()

try:
    socket.create_connection(("127.0.0.1", free_port), timeout=2)
except ConnectionRefusedError:
    print("Connection refused: host reachable, nothing listening on that port")

server = socket.socket(); server.bind(("127.0.0.1", 0)); server.listen()
c = socket.create_connection(server.getsockname())
conn, _ = server.accept()
c.sendall(b"ordered "); c.sendall(b"bytes")
c.close()
data = b""
while chunk := conn.recv(1024):
    data += chunk
print("Received in order:", data.decode())
```

## Expected Output

```output
Connection refused: host reachable, nothing listening on that port
Received in order: ordered bytes
```

## Comparisons

| Error | Usual meaning |
|---|---|
| Connection refused | Host reached, no service on the port (or actively rejected) |
| Connection timed out | Packets dropped: firewall, wrong IP/route, host down |
| Connection reset | Other side closed abruptly (crash, idle timeout, proxy) |

## Common Mistakes

- Treating "refused" and "timed out" the same — they point to different layers.
- Opening a new connection per request instead of reusing (pooling) — handshakes add latency.
- Ignoring idle timeouts on load balancers that reset long-running connections.

## Interview Questions

### Q: What is TCP?
> level: Basic | type: Definition | exp: Fresher

A connection-oriented transport protocol that provides reliable, ordered, error-checked delivery using a handshake, sequence numbers, acknowledgements and retransmission.

### Q: Explain the TCP three-way handshake.
> level: Intermediate | type: Internal working | exp: 1–2 years

The client sends SYN with its initial sequence number, the server responds with SYN-ACK acknowledging it and sending its own sequence number, and the client replies ACK. Both sides now have agreed sequence numbers and the connection is established.

### Q: What is the difference between "connection refused" and "connection timed out"?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

Refused means a reply (RST) came back: the host is reachable but nothing listens or it rejects you. Timed out means no reply: a firewall dropped the packets, the route is wrong or the host is down.

## Practice

1. Run `netstat -an | findstr ESTABLISHED` and identify TCP connections.
2. Explain why database connection pooling improves performance.

## Summary

- TCP = **reliable, ordered, connection-based**.
- SYN → SYN-ACK → ACK.
- Know refused vs timed out vs reset.
