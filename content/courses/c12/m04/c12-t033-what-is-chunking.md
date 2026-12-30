---
id: c12-t033
title: "What is chunking?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-chunking]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t032]
related: [c12-t034]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is chunking?**

## Technical Definition

Chunking divides documents into smaller units suitable for retrieval and model context. Good chunks preserve enough meaning and source metadata to answer questions accurately.

## Detailed Explanation

Chunking divides documents into smaller units suitable for retrieval and model context. Good chunks preserve enough meaning and source metadata to answer questions accurately.

**RAG engineering context:** Choose chunk boundaries using retrieval quality, context needs and token budgets.

## Simple Explanation

A 20-page runbook is split into sections that can be independently retrieved.

## Why It Matters

Choose chunk boundaries using retrieval quality, context needs and token budgets. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Chunking divides documents into smaller units suitable for retrieval and model context. Good chunks preserve enough meaning and source metadata to answer questions accurately.
3. **Result:** A 20-page runbook is split into sections that can be independently retrieved.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is chunking?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  DOC["10-page policy"] --> F["fixed-size: 500 tokens, 50 overlap"]
  DOC --> S["semantic / heading-based chunks"]
  F --> C1["chunk 1"]
  F --> C2["chunk 2 (overlaps chunk 1)"]
  S --> C3["'Leave policy' section"]
  C1 & C2 & C3 --> M["each chunk keeps doc_id, page, heading"]
```

## Real-World Example

A 20-page runbook is split into sections that can be independently retrieved.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is chunking?
> level: Basic | type: Definition

Chunking divides documents into smaller units suitable for retrieval and model context. Good chunks preserve enough meaning and source metadata to answer questions accurately.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

A 20-page runbook is split into sections that can be independently retrieved.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is chunking?</summary>

**Answer:** Chunking divides documents into smaller units suitable for retrieval and model context. Good chunks preserve enough meaning and source metadata to answer questions accurately.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Chunking divides documents into smaller units suitable for retrieval and model context. Good chunks preserve enough meaning and source metadata to answer questions accurately.
- Choose chunk boundaries using retrieval quality, context needs and token budgets.
