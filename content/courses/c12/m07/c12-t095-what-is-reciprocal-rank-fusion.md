---
id: c12-t095
title: "What is reciprocal rank fusion?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-reciprocal-rank-fusion]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t094]
related: [c12-t096]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is reciprocal rank fusion?**

## Technical Definition

Reciprocal Rank Fusion (RRF) combines ranked lists by summing reciprocal rank contributions, commonly 1/(k+rank), without requiring scores to share a scale.

## Detailed Explanation

Reciprocal Rank Fusion (RRF) combines ranked lists by summing reciprocal rank contributions, commonly 1/(k+rank), without requiring scores to share a scale.

**RAG engineering context:** Balance lexical and semantic search and measure retrieval quality.

## Simple Explanation

Merge BM25 and vector search lists so documents ranked highly in either can surface.

## Why It Matters

Balance lexical and semantic search and measure retrieval quality. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Reciprocal Rank Fusion (RRF) combines ranked lists by summing reciprocal rank contributions, commonly 1/(k+rank), without requiring scores to share a scale.
3. **Result:** Merge BM25 and vector search lists so documents ranked highly in either can surface.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is reciprocal rank fusion?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Merge BM25 and vector search lists so documents ranked highly in either can surface.

## Practical Implementation

This is a **local, executable illustration**, not a live embedding-model or search-service call.

```python
ranks=[["A","B","C"],["B","C","A"]]
scores={x:sum(1/(60+rank+1) for ranking in ranks for rank,y in enumerate(ranking) if y==x) for x in "ABC"}
print(sorted(scores,key=scores.get,reverse=True))
```

## Expected Output

```text
['B', 'A', 'C']
```

The output was produced by executing the Python example.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is reciprocal rank fusion?
> level: Basic | type: Definition

Reciprocal Rank Fusion (RRF) combines ranked lists by summing reciprocal rank contributions, commonly 1/(k+rank), without requiring scores to share a scale.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

Merge BM25 and vector search lists so documents ranked highly in either can surface.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is reciprocal rank fusion?</summary>

**Answer:** Reciprocal Rank Fusion (RRF) combines ranked lists by summing reciprocal rank contributions, commonly 1/(k+rank), without requiring scores to share a scale.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Reciprocal Rank Fusion (RRF) combines ranked lists by summing reciprocal rank contributions, commonly 1/(k+rank), without requiring scores to share a scale.
- Balance lexical and semantic search and measure retrieval quality.
