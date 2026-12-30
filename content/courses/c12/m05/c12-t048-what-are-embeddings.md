---
id: c12-t048
title: "What are embeddings?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-are-embeddings]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t047]
related: [c12-t049]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What are embeddings?**

## Technical Definition

An embedding is a dense numerical vector learned or produced by a model to represent information so similarity operations can compare related items in a vector space.

## Detailed Explanation

An embedding is a dense numerical vector learned or produced by a model to represent information so similarity operations can compare related items in a vector space.

**RAG engineering context:** Use compatible embeddings and similarity metrics; evaluate on domain queries.

## Simple Explanation

A VPN troubleshooting paragraph and a similar question have nearby vectors under a suitable text embedding model.

## Why It Matters

Use compatible embeddings and similarity metrics; evaluate on domain queries. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** An embedding is a dense numerical vector learned or produced by a model to represent information so similarity operations can compare related items in a vector space.
3. **Result:** A VPN troubleshooting paragraph and a similar question have nearby vectors under a suitable text embedding model.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What are embeddings?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  W1["'king'"] --> E["embedding model"]
  W2["'queen'"] --> E
  W3["'invoice'"] --> E
  E --> V1["[0.81, 0.12, ...]"]
  E --> V2["[0.79, 0.15, ...]"]
  E --> V3["[-0.40, 0.66, ...]"]
  V1 -.->|"close: similar meaning"| V2
  V1 -.->|"far"| V3
```

## Real-World Example

A VPN troubleshooting paragraph and a similar question have nearby vectors under a suitable text embedding model.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What are embeddings?
> level: Basic | type: Definition

An embedding is a dense numerical vector learned or produced by a model to represent information so similarity operations can compare related items in a vector space.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

A VPN troubleshooting paragraph and a similar question have nearby vectors under a suitable text embedding model.

## Check Your Understanding

<details>
<summary>What is the main idea behind what are embeddings?</summary>

**Answer:** An embedding is a dense numerical vector learned or produced by a model to represent information so similarity operations can compare related items in a vector space.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- An embedding is a dense numerical vector learned or produced by a model to represent information so similarity operations can compare related items in a vector space.
- Use compatible embeddings and similarity metrics; evaluate on domain queries.
