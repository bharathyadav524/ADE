---
id: c35-t015
title: "Object storage"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, object-storage]
objectives:
  - "Explain Object storage in a system design interview."
  - "Evaluate scale, reliability, security and cost trade-offs."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 35 review draft.
---
## Interview Question

**Object storage**

## Short Interview Definition

Object storage holds large immutable-ish objects addressed by keys, optimized for durability and scale.

## Technical Definition

Blobs are read/written through APIs; tiering and lifecycle manage cost; transactional table layers add ACID semantics for data lakes.

## Detailed Explanation

**Concept:** Object storage holds large immutable-ish objects addressed by keys, optimized for durability and scale.

**Mechanism / architecture:** Blobs are read/written through APIs; tiering and lifecycle manage cost; transactional table layers add ACID semantics for data lakes.

**Use case:** Store PDFs and Parquet on ADLS/S3, not inside SQL rows.

**Failure/trade-off:** Treating object storage as a low-latency transactional database.

## Simple Explanation

Object storage holds large immutable-ish objects addressed by keys, optimized for durability and scale. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Store PDFs and Parquet on ADLS/S3, not inside SQL rows. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Blobs are read/written through APIs; tiering and lifecycle manage cost; transactional table layers add ACID semantics for data lakes.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

Concept map for **Object storage**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["AI & Data System Design<br/>module: Building Blocks"] --> T(["Object storage"])
  T --> D["What it is<br/>Blobs are read/written through<br/>APIs, tiering and lifecycle manage<br/>cost, transactional table layers<br/>add ACID semantics ..."]
  T --> W["Why it matters<br/>Store PDFs and Parquet on ADLS/S3,<br/>not inside SQL rows."]
  D --> E["Real example<br/>Store PDFs and Parquet on ADLS/S3,<br/>not inside SQL rows."]
  D --> M["Watch out<br/>Treating object storage as a<br/>low-latency transactional<br/>database."]
```

## Real-World Example

Store PDFs and Parquet on ADLS/S3, not inside SQL rows.

## Common Mistakes

- Treating object storage as a low-latency transactional database.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Treating object storage as a low-latency transactional database.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Object storage?
> level: Basic | type: Definition

Object storage holds large immutable-ish objects addressed by keys, optimized for durability and scale.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Blobs are read/written through APIs; tiering and lifecycle manage cost; transactional table layers add ACID semantics for data lakes.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Store PDFs and Parquet on ADLS/S3, not inside SQL rows. **Risk:** Treating object storage as a low-latency transactional database.

## Check Your Understanding

<details>
<summary>What is a key design failure for object storage?</summary>

**Answer:** Treating object storage as a low-latency transactional database.

</details>

## Practice

1. Choose paths, retention and redundancy for 10 TB of documents.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- Object storage holds large immutable-ish objects addressed by keys, optimized for durability and scale.
- Blobs are read/written through APIs; tiering and lifecycle manage cost; transactional table layers add ACID semantics for data lakes.
- **Avoid:** Treating object storage as a low-latency transactional database.
