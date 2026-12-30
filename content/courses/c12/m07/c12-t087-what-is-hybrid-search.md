---
id: c12-t087
title: "What is hybrid search?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-hybrid-search]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t086]
related: [c12-t088]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is hybrid search?**

## Technical Definition

Hybrid search combines lexical and semantic retrieval signals to capture both exact-term matches and meaning-based relevance, often merging ranked lists.

## Detailed Explanation

Hybrid search combines lexical and semantic retrieval signals to capture both exact-term matches and meaning-based relevance, often merging ranked lists.

**RAG engineering context:** Balance lexical and semantic search and measure retrieval quality.

## Simple Explanation

Search a ticket code with BM25 and a natural-language issue description with vectors.

## Why It Matters

Balance lexical and semantic search and measure retrieval quality. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Hybrid search combines lexical and semantic retrieval signals to capture both exact-term matches and meaning-based relevance, often merging ranked lists.
3. **Result:** Search a ticket code with BM25 and a natural-language issue description with vectors.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is hybrid search?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Q["query"] --> BM["BM25 keyword search"]
  Q --> VS["vector search"]
  BM --> L1["ranked list A"]
  VS --> L2["ranked list B"]
  L1 & L2 --> RRF["Reciprocal Rank Fusion<br/>score = sum 1 / (k + rank)"]
  RRF --> TOP["fused top-k"]
```

## Real-World Example

Search a ticket code with BM25 and a natural-language issue description with vectors.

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

### Q: What is hybrid search?
> level: Basic | type: Definition

Hybrid search combines lexical and semantic retrieval signals to capture both exact-term matches and meaning-based relevance, often merging ranked lists.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

Search a ticket code with BM25 and a natural-language issue description with vectors.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is hybrid search?</summary>

**Answer:** Hybrid search combines lexical and semantic retrieval signals to capture both exact-term matches and meaning-based relevance, often merging ranked lists.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Hybrid search combines lexical and semantic retrieval signals to capture both exact-term matches and meaning-based relevance, often merging ranked lists.
- Balance lexical and semantic search and measure retrieval quality.
