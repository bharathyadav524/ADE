---
id: c24-t083
title: "Private endpoints"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, private-endpoints]
objectives:
  - "'Private endpoints' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t082]
related: [c24-t084]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Private endpoints**

## Short Interview Definition

Private endpoints give private IP access over Azure Private Link, so data and ADF traffic avoid the public internet.

## Technical Definition

Two kinds: (1) **managed private endpoints** created from ADF managed VNet to data stores (approve on target); (2) **private endpoints for the factory itself** (dataFactory for authoring/runtime and portal) in your VNet, used by SHIR and users. DNS (private DNS zones) must resolve correctly. Disable public network access on stores after.

## Detailed Explanation

Needed in regulated companies where storage/SQL have public access disabled.

## Simple Explanation

A private corridor between buildings instead of walking on the public road.

## Why It Matters

Enterprise security interview topic.

## How It Works Internally

1. Create private endpoint.
2. Approve on target.
3. Configure DNS.
4. Disable public access.
5. Test.

## Visual Explanation

This diagram shows how **Private endpoints** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph VNET["Your VNet"]
    APP["app / Databricks"] --> PE["private endpoint 10.0.3.5"]
  end
  PE -->|"Microsoft backbone"| ST[("Storage account<br/>public access disabled")]
  DNS["private DNS zone<br/>account.blob.core.windows.net -> 10.0.3.5"] -.-> APP
```

## Real-World Example

Audit required no public endpoints; all stores moved to private endpoints.

## Common Mistakes

- Forgetting approval.
- DNS resolving to public IP.

## Troubleshooting

Connection fails → nslookup resolves to private IP? approved? NSG/firewall?

## Interview Questions

### Q: What is a private endpoint?
> level: Intermediate | type: Definition

Private IP for a service via Private Link.

### Q: Managed PE vs factory PE?
> level: Advanced | type: Comparison

Managed PE: ADF to stores; factory PE: clients/SHIR to ADF.

### Q: Private endpoint not working?
> level: Advanced | type: Troubleshooting

Check approval and private DNS.

## Check Your Understanding

<details>
<summary>What must be approved?</summary>

**Answer:** The private endpoint connection on the target resource.

</details>

## Practice

1. Draw private connectivity for your project.

## Summary

- Private Link.
- Two kinds.
- DNS matters.
