---
id: c12-t051
title: "What is a vector?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-a-vector]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t050]
related: [c12-t052]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is a vector?**

## Technical Definition

A vector is an ordered list of numeric components representing a point or direction in a feature space. Vector search compares such representations using a defined similarity metric.

## Detailed Explanation

A vector is an ordered list of numeric components representing a point or direction in a feature space. Vector search compares such representations using a defined similarity metric.

**RAG engineering context:** Use compatible embeddings and similarity metrics; evaluate on domain queries.

## Simple Explanation

A two-dimensional vector [3,4] has Euclidean length 5.

## Why It Matters

Use compatible embeddings and similarity metrics; evaluate on domain queries. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** A vector is an ordered list of numeric components representing a point or direction in a feature space. Vector search compares such representations using a defined similarity metric.
3. **Result:** A two-dimensional vector [3,4] has Euclidean length 5.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is a vector?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  A["a = [1, 2]"] --> DOT["a . b = 1x3 + 2x4 = 11"]
  B["b = [3, 4]"] --> DOT
  DOT --> COS["cosine = a.b / (|a| |b|)<br/>= 11 / (2.24 x 5) = 0.98"]
  COS --> MEAN["near 1 -> same direction / similar meaning"]
```

## Real-World Example

A two-dimensional vector [3,4] has Euclidean length 5.

## Practical Implementation

This is a **local, executable illustration**, not a live embedding-model or search-service call.

```python
import math
print(math.sqrt(3**2+4**2))
```

## Expected Output

```text
5.0
```

The output was produced by executing the Python example.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is a vector?
> level: Basic | type: Definition

A vector is an ordered list of numeric components representing a point or direction in a feature space. Vector search compares such representations using a defined similarity metric.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

A two-dimensional vector [3,4] has Euclidean length 5.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is a vector?</summary>

**Answer:** A vector is an ordered list of numeric components representing a point or direction in a feature space. Vector search compares such representations using a defined similarity metric.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- A vector is an ordered list of numeric components representing a point or direction in a feature space. Vector search compares such representations using a defined similarity metric.
- Use compatible embeddings and similarity metrics; evaluate on domain queries.
