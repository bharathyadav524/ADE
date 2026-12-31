---
id: c01-t076
title: "What is a Port?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [networking, ports]
objectives:
  - "Define a port and port ranges."
  - "Know common port numbers."
  - "Test whether a port is open."
prerequisites: [c01-t075]
related: [c01-t077]
glossary:
  - term: "Port"
    definition: "A 16-bit number that identifies a specific application or service on a device for TCP or UDP traffic."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Port?**

## Technical Definition

A **port** is a **16-bit number (0–65535)** used by TCP and UDP to identify which **application or service** on a device should receive the data. The IP address finds the machine; the port finds the program. Ranges: **well-known 0–1023** (HTTP 80, HTTPS 443, SSH 22), **registered 1024–49151** (SQL Server 1433, PostgreSQL 5432), **dynamic/ephemeral 49152–65535** (temporary client ports).

## Simple Explanation

The IP address is the building address; the port is the flat number. A letter to "10.0.0.9 flat 1433" goes to SQL Server, "flat 443" goes to the web server.

## Why It Matters

Connectivity errors usually come down to ports: is SQL Server listening on 1433, is it allowed in the NSG/firewall, is a corporate proxy blocking 5432? `Test-NetConnection host -Port 1433` is a daily troubleshooting command.

## How It Works Internally

1. A server program **listens** on a port (binds to IP:port).
2. A client connects from a random **ephemeral port** to the server's port.
3. The OS uses the **5-tuple** (protocol, source IP, source port, destination IP, destination port) to deliver data to the right socket.
4. Firewalls allow or block traffic by port.

## Visual Explanation

![Ports route traffic to the right application](images/courses/c01/ports.svg "Ports route traffic to the right application")

## Practical Implementation

Try it yourself:

```python
import socket

def is_open(host, port):
    with socket.socket() as s:
        s.settimeout(1)
        return s.connect_ex((host, port)) == 0

server = socket.socket(); server.bind(("127.0.0.1", 0)); server.listen()
port = server.getsockname()[1]
print("Listening port open:", is_open("127.0.0.1", port))
server.close()
print("After closing:", is_open("127.0.0.1", port))
well_known = {"ssh": 22, "http": 80, "https": 443, "sqlserver": 1433}
for name, p in well_known.items():
    print(f"{name:9} -> {p:5} ({'well-known' if p < 1024 else 'registered'})")
```

## Expected Output

```output
Listening port open: True
After closing: False
ssh       ->    22 (well-known)
http      ->    80 (well-known)
https     ->   443 (well-known)
sqlserver ->  1433 (registered)
```

## Comparisons

| Port | Service |
|---|---|
| 22 | SSH / SFTP |
| 53 | DNS |
| 80 / 443 | HTTP / HTTPS |
| 1433 | SQL Server |
| 3306 / 5432 | MySQL / PostgreSQL |
| 3389 | RDP |

## Common Mistakes

- Exposing RDP 3389 or SSH 22 to the whole Internet.
- Opening a port in the OS firewall but not in the cloud NSG (or vice versa).
- Assuming a service uses its default port — named SQL instances often use dynamic ports.

## Interview Questions

### Q: What is a port?
> level: Basic | type: Definition | exp: Fresher

A 16-bit number that identifies a specific service or application on a device so TCP/UDP traffic reaches the right program.

### Q: What is the difference between an IP address and a port?
> level: Basic | type: Comparison | exp: Fresher

An IP address identifies the device on a network; a port identifies the application on that device. Together (IP:port) they form a socket endpoint.

### Q: How do you check if a remote database port is reachable from a VM?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

Windows: `Test-NetConnection dbserver -Port 1433`. Linux: `nc -vz dbserver 5432`. If it fails, check DNS, the server listening state, OS firewall, NSG/cloud firewall and any proxy.

## Practice

1. Run `netstat -an` and find listening ports.
2. Run `Test-NetConnection google.com -Port 443`.

## Summary

- Port = **which application** on a device.
- Well-known, registered, ephemeral ranges.
- Most connection issues are port/firewall issues.
