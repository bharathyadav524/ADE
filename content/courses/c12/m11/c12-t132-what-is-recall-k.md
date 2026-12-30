---
id: c12-t132
title: "What is Recall@K?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-recall-k]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t131]
related: [c12-t133]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is Recall@K?**

## Technical Definition

Recall@K is the fraction of all relevant items retrieved among the top K results, using a defined ground-truth relevance set.

## Detailed Explanation

Recall@K is the fraction of all relevant items retrieved among the top K results, using a defined ground-truth relevance set.

**RAG engineering context:** Measure retrieval and generation separately with representative reference data.

## Simple Explanation

If 4 of 5 relevant documents appear in top 10, Recall@10 is 0.8.

## Why It Matters

Measure retrieval and generation separately with representative reference data. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Recall@K is the fraction of all relevant items retrieved among the top K results, using a defined ground-truth relevance set.
3. **Result:** If 4 of 5 relevant documents appear in top 10, Recall@10 is 0.8.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is Recall@K?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  G["gold set: question + expected doc + answer"] --> RET["retrieval"]
  RET --> M1["recall@k, MRR"]
  RET --> GEN["generation"]
  GEN --> M2["faithfulness, answer relevance"]
  M1 & M2 --> DASH["compare versions before release"]
```

## Real-World Example

If 4 of 5 relevant documents appear in top 10, Recall@10 is 0.8.

## Practical Implementation

This is a **local, executable illustration**, not a live embedding-model or search-service call.

```python
relevant={"A","B","C","D","E"};top10=["A","B","D","F"]
print(len(relevant.intersection(top10))/len(relevant))
```

## Expected Output

```text
0.6
```

The output was produced by executing the Python example.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is Recall@K?
> level: Basic | type: Definition

Recall@K is the fraction of all relevant items retrieved among the top K results, using a defined ground-truth relevance set.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

If 4 of 5 relevant documents appear in top 10, Recall@10 is 0.8.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is recall@k?</summary>

**Answer:** Recall@K is the fraction of all relevant items retrieved among the top K results, using a defined ground-truth relevance set.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Recall@K is the fraction of all relevant items retrieved among the top K results, using a defined ground-truth relevance set.
- Measure retrieval and generation separately with representative reference data.
