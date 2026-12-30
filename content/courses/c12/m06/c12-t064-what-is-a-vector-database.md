---
id: c12-t064
title: "What is a vector database?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-a-vector-database]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t063]
related: [c12-t065]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is a vector database?**

## Technical Definition

A vector database stores embeddings with identifiers and metadata and supports similarity search, often through approximate nearest-neighbor indexes and filtering.

## Detailed Explanation

A vector database stores embeddings with identifiers and metadata and supports similarity search, often through approximate nearest-neighbor indexes and filtering.

**RAG engineering context:** Select vector indexes and filters according to recall, latency, cost and permissions.

## Simple Explanation

An index stores chunk_id, embedding, source URL and permissions.

## Why It Matters

Select vector indexes and filters according to recall, latency, cost and permissions. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** A vector database stores embeddings with identifiers and metadata and supports similarity search, often through approximate nearest-neighbor indexes and filtering.
3. **Result:** An index stores chunk_id, embedding, source URL and permissions.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is a vector database?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Q["query vector"] --> E["entry point (top layer)"]
  E --> L1["greedy hop to closer neighbors"]
  L1 --> L0["bottom layer: dense neighbor graph"]
  L0 --> K["top-k approximate nearest chunks"]
  NOTE["HNSW: fast, approximate<br/>exact KNN: slow at scale"] -.-> L0
```

## Real-World Example

An index stores chunk_id, embedding, source URL and permissions.

## Architecture / Pseudocode

```text
1. Authenticate the requesting user.
2. Search only documents the user can access.
3. Rank and validate source passages.
4. Assemble a prompt with source IDs and evidence.
5. Generate an answer, verify citations and log diagnostics.
```

This is **pseudocode**, not a deployed service or an executed API call.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is a vector database?
> level: Basic | type: Definition

A vector database stores embeddings with identifiers and metadata and supports similarity search, often through approximate nearest-neighbor indexes and filtering.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

An index stores chunk_id, embedding, source URL and permissions.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is a vector database?</summary>

**Answer:** A vector database stores embeddings with identifiers and metadata and supports similarity search, often through approximate nearest-neighbor indexes and filtering.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- A vector database stores embeddings with identifiers and metadata and supports similarity search, often through approximate nearest-neighbor indexes and filtering.
- Select vector indexes and filters according to recall, latency, cost and permissions.
