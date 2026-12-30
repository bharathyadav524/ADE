---
id: c12-t085
title: "What is BM25?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-bm25]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t084]
related: [c12-t086]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is BM25?**

## Technical Definition

BM25 is a probabilistic lexical ranking function using term frequency, inverse document frequency and document-length normalization to score document relevance to a query.

## Detailed Explanation

BM25 is a probabilistic lexical ranking function using term frequency, inverse document frequency and document-length normalization to score document relevance to a query.

**RAG engineering context:** Balance lexical and semantic search and measure retrieval quality.

## Simple Explanation

A document containing a rare error code receives a higher lexical score than one containing only common words.

## Why It Matters

Balance lexical and semantic search and measure retrieval quality. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** BM25 is a probabilistic lexical ranking function using term frequency, inverse document frequency and document-length normalization to score document relevance to a query.
3. **Result:** A document containing a rare error code receives a higher lexical score than one containing only common words.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is BM25?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  D["documents"] --> TF["TF: how often term appears in doc"]
  D --> IDF["IDF: log(N / docs containing term)<br/>rare terms weigh more"]
  TF & IDF --> W["weight = TF x IDF"]
  W --> R["rank documents for query"]
```

## Real-World Example

A document containing a rare error code receives a higher lexical score than one containing only common words.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is BM25?
> level: Basic | type: Definition

BM25 is a probabilistic lexical ranking function using term frequency, inverse document frequency and document-length normalization to score document relevance to a query.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

A document containing a rare error code receives a higher lexical score than one containing only common words.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is bm25?</summary>

**Answer:** BM25 is a probabilistic lexical ranking function using term frequency, inverse document frequency and document-length normalization to score document relevance to a query.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- BM25 is a probabilistic lexical ranking function using term frequency, inverse document frequency and document-length normalization to score document relevance to a query.
- Balance lexical and semantic search and measure retrieval quality.
