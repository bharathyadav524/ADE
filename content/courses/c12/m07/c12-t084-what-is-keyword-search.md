---
id: c12-t084
title: "What is keyword search?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-keyword-search]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t083]
related: [c12-t085]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is keyword search?**

## Technical Definition

Keyword search matches query terms against indexed document terms, commonly using inverted indexes and lexical ranking functions.

## Detailed Explanation

Keyword search matches query terms against indexed document terms, commonly using inverted indexes and lexical ranking functions.

**RAG engineering context:** Balance lexical and semantic search and measure retrieval quality.

## Simple Explanation

Search for exact error code 0x80070005 in a support knowledge base.

## Why It Matters

Balance lexical and semantic search and measure retrieval quality. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Keyword search matches query terms against indexed document terms, commonly using inverted indexes and lexical ranking functions.
3. **Result:** Search for exact error code 0x80070005 in a support knowledge base.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is keyword search?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Search for exact error code 0x80070005 in a support knowledge base.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is keyword search?
> level: Basic | type: Definition

Keyword search matches query terms against indexed document terms, commonly using inverted indexes and lexical ranking functions.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

Search for exact error code 0x80070005 in a support knowledge base.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is keyword search?</summary>

**Answer:** Keyword search matches query terms against indexed document terms, commonly using inverted indexes and lexical ranking functions.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Keyword search matches query terms against indexed document terms, commonly using inverted indexes and lexical ranking functions.
- Balance lexical and semantic search and measure retrieval quality.
