---
id: c12-t083
title: "What is semantic search?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-semantic-search]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t082]
related: [c12-t084]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is semantic search?**

## Technical Definition

Semantic search uses learned representations or semantic ranking to retrieve conceptually related content even when exact terms differ.

## Detailed Explanation

Semantic search uses learned representations or semantic ranking to retrieve conceptually related content even when exact terms differ.

**RAG engineering context:** Balance lexical and semantic search and measure retrieval quality.

## Simple Explanation

“Unable to connect to corporate tunnel” retrieves a document about VPN failures.

## Why It Matters

Balance lexical and semantic search and measure retrieval quality. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Semantic search uses learned representations or semantic ranking to retrieve conceptually related content even when exact terms differ.
3. **Result:** “Unable to connect to corporate tunnel” retrieves a document about VPN failures.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is semantic search?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Q["'how many leave days?'"] --> EQ["query embedding"]
  EQ --> S["cosine similarity vs all chunk vectors"]
  S --> R1["0.89 Leave policy section 2"]
  S --> R2["0.81 HR FAQ"]
  S --> R3["0.32 IT policy (ignored)"]
```

## Real-World Example

“Unable to connect to corporate tunnel” retrieves a document about VPN failures.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is semantic search?
> level: Basic | type: Definition

Semantic search uses learned representations or semantic ranking to retrieve conceptually related content even when exact terms differ.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

“Unable to connect to corporate tunnel” retrieves a document about VPN failures.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is semantic search?</summary>

**Answer:** Semantic search uses learned representations or semantic ranking to retrieve conceptually related content even when exact terms differ.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Semantic search uses learned representations or semantic ranking to retrieve conceptually related content even when exact terms differ.
- Balance lexical and semantic search and measure retrieval quality.
