---
id: c35-t010
title: "Caching"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, caching]
objectives:
  - "Explain Caching in a system design interview."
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

**Caching**

## Short Interview Definition

Caching stores frequently reused results close to consumers to reduce latency and origin load.

## Technical Definition

Cache-aside reads from Redis/CDN on hit, fetches source on miss, writes TTL; invalidation handles updates and permissions.

## Detailed Explanation

**Concept:** Caching stores frequently reused results close to consumers to reduce latency and origin load.

**Mechanism / architecture:** Cache-aside reads from Redis/CDN on hit, fetches source on miss, writes TTL; invalidation handles updates and permissions.

**Use case:** Cache public catalog results for 60s, but scope personalized RAG responses by user/ACL.

**Failure/trade-off:** Cross-tenant cache keys leaking private data.

## Simple Explanation

Caching stores frequently reused results close to consumers to reduce latency and origin load. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Cache public catalog results for 60s, but scope personalized RAG responses by user/ACL. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Cache-aside reads from Redis/CDN on hit, fetches source on miss, writes TTL; invalidation handles updates and permissions.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Caching** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  REQ["request"] --> C{"cache hit?"}
  C -->|"yes"| R1["cached answer (no tokens)"]
  C -->|"no"| RT{"router: easy or hard?"}
  RT -->|"easy"| SM["small model"]
  RT -->|"hard"| LG["large model"]
  SM & LG --> TRIM["short prompts, capped output tokens"]
```

## Real-World Example

Cache public catalog results for 60s, but scope personalized RAG responses by user/ACL.

## Common Mistakes

- Cross-tenant cache keys leaking private data.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Cross-tenant cache keys leaking private data.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Caching?
> level: Basic | type: Definition

Caching stores frequently reused results close to consumers to reduce latency and origin load.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Cache-aside reads from Redis/CDN on hit, fetches source on miss, writes TTL; invalidation handles updates and permissions.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Cache public catalog results for 60s, but scope personalized RAG responses by user/ACL. **Risk:** Cross-tenant cache keys leaking private data.

## Check Your Understanding

<details>
<summary>What is a key design failure for caching?</summary>

**Answer:** Cross-tenant cache keys leaking private data.

</details>

## Practice

1. Design key, TTL and invalidation for a product query.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- Caching stores frequently reused results close to consumers to reduce latency and origin load.
- Cache-aside reads from Redis/CDN on hit, fetches source on miss, writes TTL; invalidation handles updates and permissions.
- **Avoid:** Cross-tenant cache keys leaking private data.
