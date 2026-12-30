---
id: c12-t133
title: "What is Precision@K?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-precision-k]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t132]
related: [c12-t134]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is Precision@K?**

## Technical Definition

Precision@K is the fraction of the top K retrieved results judged relevant.

## Detailed Explanation

Precision@K is the fraction of the top K retrieved results judged relevant.

**RAG engineering context:** Measure retrieval and generation separately with representative reference data.

## Simple Explanation

If 3 of the top 5 results are relevant, Precision@5 is 0.6.

## Why It Matters

Measure retrieval and generation separately with representative reference data. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Precision@K is the fraction of the top K retrieved results judged relevant.
3. **Result:** If 3 of the top 5 results are relevant, Precision@5 is 0.6.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

Concept map for **What is Precision@K?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Retrieval-Augmented Generation (RAG)<br/>module: Evaluation & Optimization"] --> T(["What is Precision@K?"])
  T --> D["What it is<br/>Precision@K is the fraction of the<br/>top K retrieved results judged<br/>relevant."]
  T --> W["Why it matters<br/>Measure retrieval and generation<br/>separately with representative<br/>reference data."]
  D --> E["Real example<br/>If 3 of the top 5 results are<br/>relevant, Precision@5 is 0.6."]
  D --> M["Watch out<br/>Treating an embedding similarity<br/>score as proof that an answer is<br/>correct."]
```

## Real-World Example

If 3 of the top 5 results are relevant, Precision@5 is 0.6.

## Practical Implementation

This is a **local, executable illustration**, not a live embedding-model or search-service call.

```python
top5=[1,0,1,1,0]
print(sum(top5)/len(top5))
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

### Q: What is Precision@K?
> level: Basic | type: Definition

Precision@K is the fraction of the top K retrieved results judged relevant.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

If 3 of the top 5 results are relevant, Precision@5 is 0.6.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is precision@k?</summary>

**Answer:** Precision@K is the fraction of the top K retrieved results judged relevant.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Precision@K is the fraction of the top K retrieved results judged relevant.
- Measure retrieval and generation separately with representative reference data.
