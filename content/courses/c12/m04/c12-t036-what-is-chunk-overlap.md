---
id: c12-t036
title: "What is chunk overlap?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-chunk-overlap]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t035]
related: [c12-t037]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is chunk overlap?**

## Technical Definition

Chunk overlap repeats a boundary portion of adjacent chunks to preserve continuity when information crosses a split, at the cost of duplicated storage and retrieval results.

## Detailed Explanation

Chunk overlap repeats a boundary portion of adjacent chunks to preserve continuity when information crosses a split, at the cost of duplicated storage and retrieval results.

**RAG engineering context:** Choose chunk boundaries using retrieval quality, context needs and token budgets.

## Simple Explanation

Two 200-token chunks overlap by 40 tokens around a paragraph boundary.

## Why It Matters

Choose chunk boundaries using retrieval quality, context needs and token budgets. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Chunk overlap repeats a boundary portion of adjacent chunks to preserve continuity when information crosses a split, at the cost of duplicated storage and retrieval results.
3. **Result:** Two 200-token chunks overlap by 40 tokens around a paragraph boundary.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is chunk overlap?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Two 200-token chunks overlap by 40 tokens around a paragraph boundary.

## Practical Implementation

This is a **local, executable illustration**, not a live embedding-model or search-service call.

```python
text="ABCDEFGHIJKL"
size,overlap=5,2
step=size-overlap
print([text[i:i+size] for i in range(0,len(text),step) if text[i:i+size]])
```

## Expected Output

```text
['ABCDE', 'DEFGH', 'GHIJK', 'JKL']
```

The output was produced by executing the Python example.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is chunk overlap?
> level: Basic | type: Definition

Chunk overlap repeats a boundary portion of adjacent chunks to preserve continuity when information crosses a split, at the cost of duplicated storage and retrieval results.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

Two 200-token chunks overlap by 40 tokens around a paragraph boundary.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is chunk overlap?</summary>

**Answer:** Chunk overlap repeats a boundary portion of adjacent chunks to preserve continuity when information crosses a split, at the cost of duplicated storage and retrieval results.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Chunk overlap repeats a boundary portion of adjacent chunks to preserve continuity when information crosses a split, at the cost of duplicated storage and retrieval results.
- Choose chunk boundaries using retrieval quality, context needs and token budgets.
