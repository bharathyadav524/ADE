---
id: c12-t081
title: "How do you choose a vector database?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, how-do-you-choose-a-vector-database]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t080]
related: [c12-t082]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**How do you choose a vector database?**

## Technical Definition

**choose a vector database** is the topic of this RAG workflow lesson. Its implementation must be defined in terms of the source data, retrieval behavior, evidence handling and security requirements rather than inferred from the topic name alone.

## Detailed Explanation

**choose a vector database** is the topic of this RAG workflow lesson. Its implementation must be defined in terms of the source data, retrieval behavior, evidence handling and security requirements rather than inferred from the topic name alone.

**RAG engineering context:** Select vector indexes and filters according to recall, latency, cost and permissions.

## Simple Explanation

For a support-knowledge assistant, examine how choose a vector database changes which authorized source passages are found and whether the answer can be verified.

## Why It Matters

Select vector indexes and filters according to recall, latency, cost and permissions. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** **choose a vector database** is the topic of this RAG workflow lesson. Its implementation must be defined in terms of the source data, retrieval behavior, evidence handling and security requirements rather than inferred from the topic name alone.
3. **Result:** For a support-knowledge assistant, examine how choose a vector database changes which authorized source passages are found and whether the answer can be verified.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **How do you choose a vector database?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Q["query vector"] --> E["entry point (top layer)"]
  E --> L1["greedy hop to closer neighbors"]
  L1 --> L0["bottom layer: dense neighbor graph"]
  L0 --> K["top-k approximate nearest chunks"]
  NOTE["HNSW: fast, approximate<br/>exact KNN: slow at scale"] -.-> L0
```

## Real-World Example

For a support-knowledge assistant, examine how choose a vector database changes which authorized source passages are found and whether the answer can be verified.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: How do you choose a vector database?
> level: Basic | type: Definition

**choose a vector database** is the topic of this RAG workflow lesson. Its implementation must be defined in terms of the source data, retrieval behavior, evidence handling and security requirements rather than inferred from the topic name alone.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

For a support-knowledge assistant, examine how choose a vector database changes which authorized source passages are found and whether the answer can be verified.

## Check Your Understanding

<details>
<summary>What is the main idea behind how do you choose a vector database?</summary>

**Answer:** **choose a vector database** is the topic of this RAG workflow lesson. Its implementation must be defined in terms of the source data, retrieval behavior, evidence handling and security requirements rather than inferred from the topic name alone.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- **choose a vector database** is the topic of this RAG workflow lesson. Its implementation must be defined in terms of the source data, retrieval behavior, evidence handling and security requirements rather than inferred from the topic name alone.
- Select vector indexes and filters according to recall, latency, cost and permissions.
