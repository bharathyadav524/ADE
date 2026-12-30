---
id: c24-t070
title: "Data Flow performance"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, data-flow-performance]
objectives:
  - "'Data Flow performance' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t069]
related: [c24-t061, c24-t025]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Data Flow performance**

## Short Interview Definition

Data flow performance depends on cluster size, startup time (TTL), partitioning, broadcast joins, and source/sink settings.

## Technical Definition

Levers: Azure IR compute type/core count, TTL for warm clusters, optimize tab partitioning (round robin, hash, key), broadcast for small streams, filter/select early, avoid many small files, sink batch size, logging level (None/Basic). Monitor shows per-stage time and partition skew.

## Detailed Explanation

Check monitoring first: startup vs transformation vs sink time.

## Simple Explanation

A bigger kitchen helps only if ingredients arrive on time and work is shared evenly.

## Why It Matters

Advanced tuning question.

## How It Works Internally

1. Read stage timings.
2. Fix skew/partitioning.
3. Broadcast small sides.
4. Right-size cluster and TTL.

## Visual Explanation

```mermaid
flowchart LR
  M["Monitor stage times"] --> S{"Slow part"}
  S -->|"startup"| T["TTL / warm IR"]
  S -->|"shuffle/skew"| P["Repartition / broadcast"]
  S -->|"sink"| K["Batch size / sink scale"]
```

## Comparison Table

| Symptom | Fix |
| --- | --- |
| Long start | TTL |
| Skewed partition | Hash/round robin |
| Slow join | Broadcast small side |
| Slow sink | Batch/scale sink |

## Real-World Example

Broadcast dimension + TTL cut a 25-minute flow to 9 minutes.

## Common Mistakes

- Bigger cluster without finding bottleneck.
- Verbose logging in production.

## Troubleshooting

One partition much bigger → data skew; repartition.

## Interview Questions

### Q: How do you tune data flows?
> level: Advanced | type: Troubleshooting

Check stage times; TTL, partitioning, broadcast, cluster size, sink settings.

### Q: What is TTL?
> level: Intermediate | type: Definition

Time a cluster stays alive for reuse.

### Q: What causes skew?
> level: Advanced | type: Definition

Uneven key distribution across partitions.

## Check Your Understanding

<details>
<summary>Fix for slow sequential startups?</summary>

**Answer:** TTL.

</details>

## Practice

1. Compare a flow with and without broadcast.

## Summary

- Measure first.
- TTL, partitioning, broadcast.
- Right-size cluster.
