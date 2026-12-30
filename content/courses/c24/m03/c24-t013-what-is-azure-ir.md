---
id: c24-t013
title: "What is Azure IR?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-azure-ir]
objectives:
  - "'What is Azure IR?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t012]
related: [c24-t010, c24-t084]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is Azure IR?**

## Short Interview Definition

Azure IR is Microsoft-managed serverless compute for copying data between cloud stores, running Mapping Data Flows and dispatching external activities.

## Technical Definition

Azure IR can be **AutoResolve** (region chosen near the sink or factory) or pinned to a region. It can run in the public network or inside a **managed virtual network** with managed private endpoints. Copy scale is controlled by DIUs; data flows use Azure IR compute settings (compute type, core count, time-to-live).

## Detailed Explanation

Create a dedicated Azure IR when you need: a fixed region (data residency), managed VNet, or specific data-flow compute/TTL settings. Use AutoResolve for simple public cloud scenarios.

**Practical situation:** `ir-azure-ci-mvnet` in Central India with managed VNet reaches a storage account that has public access disabled.

## Simple Explanation

A taxi fleet run by Microsoft; you choose which city (region) the taxis run in, or let them pick the nearest.

## Why It Matters

Shows you understand region, network and data flow compute settings.

## How It Works Internally

1. Manage → Integration runtimes → New → Azure.
2. Choose region (or AutoResolve).
3. Optionally enable managed VNet.
4. Set data flow compute size and TTL.
5. Reference it in linked services.

## Visual Explanation

Concept map for **What is Azure IR?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Integration Runtime"] --> T(["What is Azure IR?"])
  T --> D["What it is<br/>Azure IR can be AutoResolve<br/>(region chosen near the sink or<br/>factory) or pinned to a region."]
  T --> W["Why it matters<br/>Shows you understand region,<br/>network and data flow compute<br/>settings."]
  D --> E["Real example<br/>Setting data flow TTL to 10<br/>minutes let 15 sequential data<br/>flows reuse a warm cluster instead<br/>of each waiting ..."]
  D --> M["Watch out<br/>Using AutoResolve when data must<br/>stay in one region."]
```

## Real-World Example

Setting data flow TTL to 10 minutes let 15 sequential data flows reuse a warm cluster instead of each waiting several minutes for startup.

## Common Mistakes

- Using AutoResolve when data must stay in one region.
- Very long TTL leading to idle cost.
- Expecting public Azure IR to reach private endpoints.

## Troubleshooting

If Azure IR cannot reach storage with firewall enabled, either use managed VNet + private endpoint or allow trusted Azure services/IP rules as policy permits.

## Interview Questions

### Q: What is Azure IR?
> level: Basic | type: Definition

Microsoft-managed compute for cloud copy, data flows and activity dispatch.

### Q: What is AutoResolve IR?
> level: Intermediate | type: Definition

The default Azure IR that automatically picks a region, typically near the sink.

### Q: Data flows are slow to start in sequence. Fix?
> level: Advanced | type: Troubleshooting

Use an Azure IR with a time-to-live so the Spark cluster stays warm between data flows.

## Check Your Understanding

<details>
<summary>Which Azure IR setting keeps data flow clusters warm?</summary>

**Answer:** Time to live (TTL).

</details>

## Practice

1. Create a region-pinned Azure IR.
2. Run two data flows with and without TTL and compare startup.

## Summary

- Managed compute for cloud work.
- AutoResolve vs pinned region.
- Managed VNet and TTL settings matter.
