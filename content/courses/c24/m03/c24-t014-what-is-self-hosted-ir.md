---
id: c24-t014
title: "What is Self-hosted IR?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-self-hosted-ir]
objectives:
  - "'What is Self-hosted IR?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t013]
related: [c24-t010, c24-t017]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is Self-hosted IR?**

## Short Interview Definition

A self-hosted IR is ADF runtime software you install on your own Windows machines so ADF can reach data in on-premises or private networks.

## Technical Definition

SHIR registers to the factory with an authentication key and opens **outbound** HTTPS (443) connections to Azure; no inbound ports are needed. It runs Copy, Lookup, Get Metadata, Delete and dispatches to stores it can reach. It needs the required drivers (for example Oracle, SAP, ODBC, Java for Parquet/ORC). Up to 4 nodes give high availability and scale. A SHIR can be shared with other factories (linked IR).

## Detailed Explanation

Typical placement: a VM in the data center or an Azure VM in the same VNet as private resources. Keep it close to the source for speed. For Parquet/ORC writes on SHIR, a Java runtime (JRE) is required.

**Practical situation:** `shir-hyd-01/02` in a Hyderabad DC read Oracle and file shares and push to ADLS.

## Simple Explanation

Your own company van with a gate pass to enter your private campus and bring goods out to the public road.

## Why It Matters

Hybrid connectivity is common in enterprise interviews.

## How It Works Internally

1. Install SHIR on a Windows machine.
2. Register with the factory key.
3. Install drivers and JRE if needed.
4. Allow outbound 443 to Azure endpoints.
5. Use it in linked services via connectVia.

## Visual Explanation

```mermaid
flowchart LR
  subgraph ONPREM["On-prem network"]
    DB[("Oracle / SQL Server")]
    SH["SHIR node"]
  end
  SH -->|"read locally"| DB
  SH -->|"outbound HTTPS 443"| ADF["Data Factory"]
  SH -->|"write"| ADLS[("ADLS Gen2")]
```

## Comparison Table

| Requirement | Detail |
| --- | --- |
| OS | Windows |
| Network | Outbound 443, no inbound |
| Drivers | Per connector (ODBC, Oracle, SAP...) |
| Parquet/ORC | Java runtime on the node |
| HA | Up to 4 nodes |

## Real-World Example

Copy to Parquet failed on SHIR with a Java error; installing a 64-bit JRE on all nodes fixed it.

## Common Mistakes

- Installing on the database server itself (resource contention).
- Single node only in production.
- Missing JRE for Parquet.

## Troubleshooting

Use the Configuration Manager on the node (Diagnostics tab, logs), check node status in Manage → IR, and test network to source and to Azure endpoints.

## Interview Questions

### Q: What is a self-hosted IR?
> level: Basic | type: Definition

ADF runtime installed on your machines to reach private/on-prem data.

### Q: Does SHIR need inbound firewall ports?
> level: Intermediate | type: Definition

No, it uses outbound HTTPS to Azure.

### Q: Copy to Parquet fails on SHIR. First check?
> level: Intermediate | type: Troubleshooting

Whether a Java runtime is installed on the SHIR nodes.

## Check Your Understanding

<details>
<summary>How many nodes can a SHIR have?</summary>

**Answer:** Up to 4.

</details>

## Practice

1. List the drivers your SHIR needs.
2. Check node CPU/memory in the IR monitor.

## Summary

- Your machine, outbound only.
- Needs drivers and JRE for Parquet.
- Up to 4 nodes for HA.
