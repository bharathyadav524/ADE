---
id: c12-t057
title: "What is cosine similarity?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-cosine-similarity]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t056]
related: [c12-t058]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is cosine similarity?**

## Technical Definition

Cosine similarity measures the angle between two nonzero vectors using their dot product divided by the product of their norms. It is invariant to positive scaling.

## Detailed Explanation

Cosine similarity measures the angle between two nonzero vectors using their dot product divided by the product of their norms. It is invariant to positive scaling.

**RAG engineering context:** Use compatible embeddings and similarity metrics; evaluate on domain queries.

## Simple Explanation

Vectors [1,0] and [2,0] have cosine similarity 1.

## Why It Matters

Use compatible embeddings and similarity metrics; evaluate on domain queries. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Cosine similarity measures the angle between two nonzero vectors using their dot product divided by the product of their norms. It is invariant to positive scaling.
3. **Result:** Vectors [1,0] and [2,0] have cosine similarity 1.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is cosine similarity?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  A["a = [1, 2]"] --> DOT["a . b = 1x3 + 2x4 = 11"]
  B["b = [3, 4]"] --> DOT
  DOT --> COS["cosine = a.b / (|a| |b|)<br/>= 11 / (2.24 x 5) = 0.98"]
  COS --> MEAN["near 1 -> same direction / similar meaning"]
```

## Real-World Example

Vectors [1,0] and [2,0] have cosine similarity 1.

## Practical Implementation

This is a **local, executable illustration**, not a live embedding-model or search-service call.

```python
import math
a=[1,0];b=[2,0]
print(sum(x*y for x,y in zip(a,b))/(math.dist(a,[0,0])*math.dist(b,[0,0])))
```

## Expected Output

```text
1.0
```

The output was produced by executing the Python example.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is cosine similarity?
> level: Basic | type: Definition

Cosine similarity measures the angle between two nonzero vectors using their dot product divided by the product of their norms. It is invariant to positive scaling.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

Vectors [1,0] and [2,0] have cosine similarity 1.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is cosine similarity?</summary>

**Answer:** Cosine similarity measures the angle between two nonzero vectors using their dot product divided by the product of their norms. It is invariant to positive scaling.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Cosine similarity measures the angle between two nonzero vectors using their dot product divided by the product of their norms. It is invariant to positive scaling.
- Use compatible embeddings and similarity metrics; evaluate on domain queries.
