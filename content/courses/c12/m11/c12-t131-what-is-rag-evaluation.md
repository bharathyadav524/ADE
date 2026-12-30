---
id: c12-t131
title: "What is RAG evaluation?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-rag-evaluation]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t130]
related: [c12-t132]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is RAG evaluation?**

## Technical Definition

RAG evaluation measures retrieval relevance, evidence coverage, answer correctness, groundedness, latency and security using representative queries and trusted reference evidence.

## Detailed Explanation

RAG evaluation measures retrieval relevance, evidence coverage, answer correctness, groundedness, latency and security using representative queries and trusted reference evidence.

**RAG engineering context:** Measure retrieval and generation separately with representative reference data.

## Simple Explanation

Test 100 questions with expected source documents and supported answers.

## Why It Matters

Measure retrieval and generation separately with representative reference data. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** RAG evaluation measures retrieval relevance, evidence coverage, answer correctness, groundedness, latency and security using representative queries and trusted reference evidence.
3. **Result:** Test 100 questions with expected source documents and supported answers.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is RAG evaluation?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  G["gold set: question + expected doc + answer"] --> RET["retrieval"]
  RET --> M1["recall@k, MRR"]
  RET --> GEN["generation"]
  GEN --> M2["faithfulness, answer relevance"]
  M1 & M2 --> DASH["compare versions before release"]
```

## Real-World Example

Test 100 questions with expected source documents and supported answers.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is RAG evaluation?
> level: Basic | type: Definition

RAG evaluation measures retrieval relevance, evidence coverage, answer correctness, groundedness, latency and security using representative queries and trusted reference evidence.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

Test 100 questions with expected source documents and supported answers.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is rag evaluation?</summary>

**Answer:** RAG evaluation measures retrieval relevance, evidence coverage, answer correctness, groundedness, latency and security using representative queries and trusted reference evidence.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- RAG evaluation measures retrieval relevance, evidence coverage, answer correctness, groundedness, latency and security using representative queries and trusted reference evidence.
- Measure retrieval and generation separately with representative reference data.
