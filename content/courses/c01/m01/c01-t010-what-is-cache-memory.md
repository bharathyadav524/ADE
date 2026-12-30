---
id: c01-t010
title: "What is Cache Memory?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, what-is-cache-memory]
objectives:
  - "Explain cache memory and why it exists."
  - "Describe L1, L2 and L3 cache."
  - "Understand hit, miss and locality."
prerequisites: [c01-t009]
related: [c01-t011]
glossary:
  - term: "Cache memory"
    definition: "Small, very fast memory on the CPU chip that stores recently or frequently used data so the CPU does not have to wait for RAM."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-09
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is cache memory?**

## Technical Definition

**Cache memory** is a small, very fast memory (SRAM) **on the CPU chip** that stores copies of recently or frequently used data and instructions from RAM. It reduces the average time the CPU waits for memory. Modern CPUs have **L1, L2 and L3** caches.

## Simple Explanation

You keep your phone in your pocket, not in a locker downstairs, because you use it often. Cache is the CPU’s pocket: tiny but right next to it. RAM is the locker: bigger but a long walk away.

## Why It Matters

The idea of caching is everywhere in engineering: CPU cache, browser cache, **Redis** cache for APIs, **Spark `cache()`** for DataFrames, and **prompt caching** for LLMs. All follow the same rule: keep frequently used data closer and faster.

## How It Works Internally

1. The CPU needs data at some address. It checks **L1** first.
2. **Cache hit:** the data is there — returned in about 1 ns.
3. **Cache miss:** check **L2**, then **L3**, then **RAM** (about 100 ns).
4. When data is loaded from RAM, a whole **cache line** (typically 64 bytes) is copied, so neighbouring data is also ready.
5. When the cache is full, old lines are evicted (often using a policy similar to *least recently used*).

| Level | Typical size | Location | Approx. speed |
|---|---|---|---|
| L1 | 32–64 KB per core | inside each core | ~1 ns |
| L2 | ~1–2 MB per core | per core | a few ns |
| L3 | tens of MB | shared by all cores | ~10–40 ns |

Sizes and times vary by CPU model.

## Visual Explanation

![Memory hierarchy](images/courses/c01/memory-hierarchy.svg "Cache sits between registers and RAM")

![CPU architecture showing L1, L2 and L3 caches](images/courses/c01/cpu-architecture.svg "L1 and L2 are per core; L3 is shared")

## Real-World Example

Reading a table **row by row in the order it is stored** is fast because each cache line brings the next values with it (*spatial locality*). Jumping randomly across a large array causes many cache misses. This is one reason columnar formats such as **Parquet** and libraries such as **NumPy** are fast: they keep values of one column next to each other in memory.

## Comparisons

| Cache | RAM |
|---|---|
| On the CPU chip | Separate memory modules |
| KB to tens of MB | GBs |
| SRAM — very fast, expensive | DRAM — slower, cheaper |
| Managed automatically by hardware | Managed by the OS |

## Common Mistakes

- **Thinking you can install more CPU cache.** It is fixed in the CPU.
- **Confusing CPU cache with browser cache.** Same idea, different layer.
- **Ignoring access patterns.** The same algorithm can be much slower with random memory access.

## Interview Questions

### Q: What is cache memory?
> level: Basic | type: Definition | exp: Fresher

Cache is small, very fast memory on the CPU that keeps copies of recently used data and instructions from RAM, so the CPU can get them without waiting for slower main memory. Modern CPUs have L1, L2 and L3 caches.

### Q: What are cache hit, cache miss and locality?
> level: Intermediate | type: Internal working | exp: 1–2 years

A **hit** means the requested data is already in cache; a **miss** means it must be fetched from a lower level or RAM. **Temporal locality**: recently used data is likely to be used again. **Spatial locality**: data near recently used data is likely to be used soon. Caches work well because most programs have good locality.

### Q: How does the CPU cache idea apply to data engineering systems?
> level: Advanced | type: Scenario-based | exp: 3–4 years

The same trade-off appears at every layer: keep hot data in faster storage. Examples: `df.cache()` in Spark for a DataFrame reused by several actions, Delta/Databricks disk caching, Redis in front of a database, and CDNs for files. Every cache needs a plan for **invalidation** (when data changes) and **size limits**; caching data that is used only once wastes memory.

## Practice

1. Put these in order from fastest to slowest: RAM, L3, register, SSD, L1.
2. Give one example of caching you have seen outside the CPU.

## Summary

- Cache = **small, fast memory on the CPU** that hides slow RAM.
- **L1 → L2 → L3 → RAM**: each level is larger and slower.
- Good **locality** = more cache hits = faster programs.
