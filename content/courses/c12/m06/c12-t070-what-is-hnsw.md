---
id: c12-t070
title: "What is HNSW?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-hnsw]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t069]
related: [c12-t071]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is HNSW?**

## Technical Definition

Hierarchical Navigable Small World (HNSW) is a graph-based approximate nearest-neighbor index using layered proximity links and greedy search to find nearby vectors efficiently.

## Detailed Explanation

Hierarchical Navigable Small World (HNSW) is a graph-based approximate nearest-neighbor index using layered proximity links and greedy search to find nearby vectors efficiently.

**RAG engineering context:** Select vector indexes and filters according to recall, latency, cost and permissions.

## Simple Explanation

A search moves from sparse upper graph layers toward dense lower layers near candidate embeddings.

## Why It Matters

Select vector indexes and filters according to recall, latency, cost and permissions. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Hierarchical Navigable Small World (HNSW) is a graph-based approximate nearest-neighbor index using layered proximity links and greedy search to find nearby vectors efficiently.
3. **Result:** A search moves from sparse upper graph layers toward dense lower layers near candidate embeddings.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is HNSW?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Q["query vector"] --> E["entry point (top layer)"]
  E --> L1["greedy hop to closer neighbors"]
  L1 --> L0["bottom layer: dense neighbor graph"]
  L0 --> K["top-k approximate nearest chunks"]
  NOTE["HNSW: fast, approximate<br/>exact KNN: slow at scale"] -.-> L0
```

## Real-World Example

A search moves from sparse upper graph layers toward dense lower layers near candidate embeddings.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is HNSW?
> level: Basic | type: Definition

Hierarchical Navigable Small World (HNSW) is a graph-based approximate nearest-neighbor index using layered proximity links and greedy search to find nearby vectors efficiently.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

A search moves from sparse upper graph layers toward dense lower layers near candidate embeddings.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is hnsw?</summary>

**Answer:** Hierarchical Navigable Small World (HNSW) is a graph-based approximate nearest-neighbor index using layered proximity links and greedy search to find nearby vectors efficiently.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Hierarchical Navigable Small World (HNSW) is a graph-based approximate nearest-neighbor index using layered proximity links and greedy search to find nearby vectors efficiently.
- Select vector indexes and filters according to recall, latency, cost and permissions.
