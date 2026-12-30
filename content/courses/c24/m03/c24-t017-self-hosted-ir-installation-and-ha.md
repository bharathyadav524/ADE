---
id: c24-t017
title: "Self-hosted IR installation and HA"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, self-hosted-ir-installation-and-ha]
objectives:
  - "'Self-hosted IR installation and HA' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t016]
related: [c24-t014]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Self-hosted IR installation and HA**

## Short Interview Definition

Install SHIR on dedicated Windows machines, register them with the key, and add up to 4 nodes to the same IR for high availability and scale.

## Technical Definition

Nodes in one logical SHIR share work; if one fails, others continue. Each node has a configurable **concurrent jobs** limit. Keep nodes on the same version (auto-update can be enabled). Communication between nodes for credential sync uses a configurable port (8060) when needed; store credentials in Key Vault to reduce this. Monitor CPU, memory, queue length.

## Detailed Explanation

Production checklist:
- At least 2 nodes, same drivers/JRE on each.
- Dedicated machines, not DB servers.
- Auto-update during maintenance windows.
- Monitor via Azure Monitor metrics/alerts for node offline.

**Practical situation:** Two nodes `shir-hyd-01/02` share `shir-hyd`; patching node 1 on Saturday does not stop loads.

## Simple Explanation

Two drivers on the same route: if one is sick, the other still delivers.

## Why It Matters

HA and scaling of SHIR is an advanced interview question.

## How It Works Internally

1. Download and install SHIR on node 1.
2. Register with key from Manage → IR.
3. Install on node 2 and register with the same key.
4. Install identical drivers/JRE.
5. Tune concurrent jobs and set alerts.

## Visual Explanation

Concept map for **Self-hosted IR installation and HA**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Integration Runtime"] --> T(["Self-hosted IR installation<br/>and HA"])
  T --> D["What it is<br/>Nodes in one logical SHIR share<br/>work, if one fails, others<br/>continue."]
  T --> W["Why it matters<br/>HA and scaling of SHIR is an<br/>advanced interview question."]
  D --> E["Real example<br/>A bank's loads kept running during<br/>Windows patching because one of<br/>two SHIR nodes stayed online."]
  D --> M["Watch out<br/>Different driver versions on nodes<br/>causing random failures."]
```

## Real-World Example

A bank's loads kept running during Windows patching because one of two SHIR nodes stayed online.

## Platform Syntax Reference

```powershell
# Reference only (not executed): register a node with the SHIR auth key
& "C:\Program Files\Microsoft Integration Runtime\5.0\Shared\dmgcmd.exe" -RegisterNewNode "<auth-key>"
```

**Not executed:** Requires Azure/SHIR environment.

## Common Mistakes

- Different driver versions on nodes causing random failures.
- Single node in production.
- Too high concurrent jobs on a small VM.

## Troubleshooting

Random failures on one node only → compare drivers/JRE/version on nodes; check node logs in Configuration Manager.

## Interview Questions

### Q: How do you make SHIR highly available?
> level: Intermediate | type: Definition

Register up to 4 nodes with the same key to one SHIR.

### Q: Copy fails only sometimes on SHIR. Why?
> level: Advanced | type: Troubleshooting

Often one node lacks the same driver/JRE or network access; compare nodes.

### Q: How do you scale SHIR?
> level: Advanced | type: Scenario-based

Add nodes, increase concurrent jobs if CPU allows, or scale up machines.

## Check Your Understanding

<details>
<summary>What must be identical across SHIR nodes?</summary>

**Answer:** Version, drivers, JRE and network access.

</details>

## Practice

1. Write a SHIR production checklist for your team.

## Summary

- Up to 4 nodes per SHIR.
- Keep nodes identical.
- Monitor and alert on node status.
