---
id: c01-t092
title: "What is Client-Server Architecture?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [web, architecture, client-server]
objectives:
  - "Define client-server architecture."
  - "Compare it with peer-to-peer."
  - "Explain scaling of the server side."
prerequisites: [c01-t091]
related: [c01-t093]
glossary:
  - term: "Client-server architecture"
    definition: "A model where clients request services or data and centralized servers provide them over a network."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Client-Server Architecture?**

## Technical Definition

**Client-server architecture** is a distributed model in which **clients** (browsers, apps, tools) send **requests** and **servers** (web, application, database servers) process them and return **responses** over a network. Servers centralize data, logic and security; many clients can share one server. Architectures are described as **2-tier** (client ↔ database) or **3-tier/n-tier** (client ↔ app server ↔ database).

## Simple Explanation

Customers (clients) order at a counter; the kitchen (server) prepares food for everyone. Customers do not cook, and the kitchen serves many customers.

## Why It Matters

Almost everything a data engineer touches is client-server: SSMS ↔ SQL Server, Python ↔ REST API, browser ↔ Databricks workspace, Spark driver ↔ executors (a related master–worker model).

## How It Works Internally

1. The server starts and listens on an address and port.
2. A client connects and sends a request in an agreed protocol (HTTP, TDS for SQL Server).
3. The server processes and responds.
4. Multiple clients are served concurrently (threads, processes, async).
5. To scale, add more server instances behind a load balancer.

## Visual Explanation

![N-tier client-server architecture](images/courses/c01/three-tier-web.svg "N-tier client-server architecture")

## Practical Implementation

Try it yourself:

```python
import socket, threading

def server(sock):
    for _ in range(3):
        conn, _ = sock.accept()
        name = conn.recv(100).decode()
        conn.sendall(f"Hello {name}, served by the central server".encode()); conn.close()

srv = socket.socket(); srv.bind(("127.0.0.1", 0)); srv.listen()
t = threading.Thread(target=server, args=(srv,)); t.start()

for client in ["laptop", "mobile", "pipeline"]:
    c = socket.create_connection(srv.getsockname())
    c.sendall(client.encode()); print(c.recv(200).decode()); c.close()
t.join(); srv.close()
```

## Expected Output

```output
Hello laptop, served by the central server
Hello mobile, served by the central server
Hello pipeline, served by the central server
```

## Comparisons

| Client-server | Peer-to-peer |
|---|---|
| Central servers provide services | Every node is both client and server |
| Easier security and backup | No single point of control |
| Server can be a bottleneck | Scales with peers |
| Web, email, databases | BitTorrent, some blockchains |

## Common Mistakes

- A single server with no redundancy (single point of failure).
- Chatty clients making hundreds of small requests instead of one batch.
- Putting business logic in clients where it cannot be controlled.

## Interview Questions

### Q: What is client-server architecture?
> level: Basic | type: Definition | exp: Fresher

A model where clients send requests and centralized servers process them and return responses over a network, e.g., browser and web server.

### Q: What is the difference between 2-tier and 3-tier architecture?
> level: Intermediate | type: Comparison | exp: 1–2 years

2-tier: the client talks directly to the database. 3-tier: client → application server → database, so logic and security are centralized in the middle tier and the database is not exposed.

### Q: How do you scale the server side?
> level: Intermediate | type: Architecture | exp: 1–2 years

Vertically (bigger machine) or horizontally (more instances behind a load balancer), keeping app servers stateless, using caching, read replicas and queues.

## Practice

1. Identify client and server in: Power BI Desktop + SQL Server.
2. Draw 2-tier vs 3-tier for a sales app.

## Summary

- Clients **request**, servers **serve**.
- 2-tier vs 3-tier/n-tier.
- Scale servers horizontally; keep them stateless.
