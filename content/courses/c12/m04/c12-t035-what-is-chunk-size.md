---
id: c12-t035
title: "What is chunk size?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-chunk-size]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t034]
related: [c12-t036]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is chunk size?**

## Technical Definition

Chunk size is the target length of a text segment, measured in characters, words or model tokens. Larger chunks preserve context but may reduce retrieval precision and increase token costs.

## Detailed Explanation

Chunk size is the target length of a text segment, measured in characters, words or model tokens. Larger chunks preserve context but may reduce retrieval precision and increase token costs.

**RAG engineering context:** Choose chunk boundaries using retrieval quality, context needs and token budgets.

## Simple Explanation

A chunk of 300 tokens may contain one troubleshooting procedure.

## Why It Matters

Choose chunk boundaries using retrieval quality, context needs and token budgets. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Chunk size is the target length of a text segment, measured in characters, words or model tokens. Larger chunks preserve context but may reduce retrieval precision and increase token costs.
3. **Result:** A chunk of 300 tokens may contain one troubleshooting procedure.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is chunk size?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

A chunk of 300 tokens may contain one troubleshooting procedure.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is chunk size?
> level: Basic | type: Definition

Chunk size is the target length of a text segment, measured in characters, words or model tokens. Larger chunks preserve context but may reduce retrieval precision and increase token costs.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

A chunk of 300 tokens may contain one troubleshooting procedure.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is chunk size?</summary>

**Answer:** Chunk size is the target length of a text segment, measured in characters, words or model tokens. Larger chunks preserve context but may reduce retrieval precision and increase token costs.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Chunk size is the target length of a text segment, measured in characters, words or model tokens. Larger chunks preserve context but may reduce retrieval precision and increase token costs.
- Choose chunk boundaries using retrieval quality, context needs and token budgets.
