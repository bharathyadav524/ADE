---
id: c12-t052
title: "What is vector dimensionality?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-vector-dimensionality]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t051]
related: [c12-t053]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is vector dimensionality?**

## Technical Definition

Vector dimensionality is the number of numerical components in an embedding. The index and query vectors must use compatible dimensions and representation models.

## Detailed Explanation

Vector dimensionality is the number of numerical components in an embedding. The index and query vectors must use compatible dimensions and representation models.

**RAG engineering context:** Use compatible embeddings and similarity metrics; evaluate on domain queries.

## Simple Explanation

A 768-dimensional query vector cannot be compared directly with 384-dimensional indexed vectors.

## Why It Matters

Use compatible embeddings and similarity metrics; evaluate on domain queries. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Vector dimensionality is the number of numerical components in an embedding. The index and query vectors must use compatible dimensions and representation models.
3. **Result:** A 768-dimensional query vector cannot be compared directly with 384-dimensional indexed vectors.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is vector dimensionality?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  A["a = [1, 2]"] --> DOT["a . b = 1x3 + 2x4 = 11"]
  B["b = [3, 4]"] --> DOT
  DOT --> COS["cosine = a.b / (|a| |b|)<br/>= 11 / (2.24 x 5) = 0.98"]
  COS --> MEAN["near 1 -> same direction / similar meaning"]
```

## Real-World Example

A 768-dimensional query vector cannot be compared directly with 384-dimensional indexed vectors.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is vector dimensionality?
> level: Basic | type: Definition

Vector dimensionality is the number of numerical components in an embedding. The index and query vectors must use compatible dimensions and representation models.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

A 768-dimensional query vector cannot be compared directly with 384-dimensional indexed vectors.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is vector dimensionality?</summary>

**Answer:** Vector dimensionality is the number of numerical components in an embedding. The index and query vectors must use compatible dimensions and representation models.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Vector dimensionality is the number of numerical components in an embedding. The index and query vectors must use compatible dimensions and representation models.
- Use compatible embeddings and similarity metrics; evaluate on domain queries.
