---
id: c12-t134
title: "What is Mean Reciprocal Rank?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-mean-reciprocal-rank]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t133]
related: [c12-t135]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is Mean Reciprocal Rank?**

## Technical Definition

Mean Reciprocal Rank (MRR) averages the reciprocal rank of the first relevant result across queries, assigning zero when none is found.

## Detailed Explanation

Mean Reciprocal Rank (MRR) averages the reciprocal rank of the first relevant result across queries, assigning zero when none is found.

**RAG engineering context:** Measure retrieval and generation separately with representative reference data.

## Simple Explanation

First relevant result at rank 2 contributes 1/2.

## Why It Matters

Measure retrieval and generation separately with representative reference data. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Mean Reciprocal Rank (MRR) averages the reciprocal rank of the first relevant result across queries, assigning zero when none is found.
3. **Result:** First relevant result at rank 2 contributes 1/2.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is Mean Reciprocal Rank?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

First relevant result at rank 2 contributes 1/2.

## Practical Implementation

This is a **local, executable illustration**, not a live embedding-model or search-service call.

```python
ranks=[1,2,4]
print(round(sum(1/r for r in ranks)/len(ranks),4))
```

## Expected Output

```text
0.5833
```

The output was produced by executing the Python example.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is Mean Reciprocal Rank?
> level: Basic | type: Definition

Mean Reciprocal Rank (MRR) averages the reciprocal rank of the first relevant result across queries, assigning zero when none is found.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

First relevant result at rank 2 contributes 1/2.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is mean reciprocal rank?</summary>

**Answer:** Mean Reciprocal Rank (MRR) averages the reciprocal rank of the first relevant result across queries, assigning zero when none is found.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Mean Reciprocal Rank (MRR) averages the reciprocal rank of the first relevant result across queries, assigning zero when none is found.
- Measure retrieval and generation separately with representative reference data.
