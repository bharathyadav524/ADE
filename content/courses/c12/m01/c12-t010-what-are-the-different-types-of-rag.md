---
id: c12-t010
title: "What are the different types of RAG?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-are-the-different-types-of-rag]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t009]
related: [c12-t011]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What are the different types of RAG?**

## Technical Definition

RAG patterns include basic retrieve-then-generate, hybrid retrieval, reranking, hierarchical retrieval, corrective retrieval, agentic retrieval and multimodal retrieval. The names describe workflow variations, not mutually exclusive model families.

## Detailed Explanation

RAG patterns include basic retrieve-then-generate, hybrid retrieval, reranking, hierarchical retrieval, corrective retrieval, agentic retrieval and multimodal retrieval. The names describe workflow variations, not mutually exclusive model families.

**RAG engineering context:** Understand why external evidence is needed and how it changes the model request.

## Simple Explanation

A hybrid RAG system combines keyword and vector matches before reranking.

## Why It Matters

Understand why external evidence is needed and how it changes the model request. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** RAG patterns include basic retrieve-then-generate, hybrid retrieval, reranking, hierarchical retrieval, corrective retrieval, agentic retrieval and multimodal retrieval. The names describe workflow variations, not mutually exclusive model families.
3. **Result:** A hybrid RAG system combines keyword and vector matches before reranking.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

Concept map for **What are the different types of RAG?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Retrieval-Augmented Generation (RAG)<br/>module: RAG Fundamentals"] --> T(["What are the different types<br/>of RAG?"])
  T --> D["What it is<br/>RAG patterns include basic<br/>retrieve-then-generate, hybrid<br/>retrieval, reranking, hierarchical<br/>retrieval, corrective ..."]
  T --> W["Why it matters<br/>Understand why external evidence<br/>is needed and how it changes the<br/>model request."]
  D --> E["Real example<br/>A hybrid RAG system combines<br/>keyword and vector matches before<br/>reranking."]
  D --> M["Watch out<br/>Treating an embedding similarity<br/>score as proof that an answer is<br/>correct."]
```

## Real-World Example

A hybrid RAG system combines keyword and vector matches before reranking.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What are the different types of RAG?
> level: Basic | type: Definition

RAG patterns include basic retrieve-then-generate, hybrid retrieval, reranking, hierarchical retrieval, corrective retrieval, agentic retrieval and multimodal retrieval. The names describe workflow variations, not mutually exclusive model families.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

A hybrid RAG system combines keyword and vector matches before reranking.

## Check Your Understanding

<details>
<summary>What is the main idea behind what are the different types of rag?</summary>

**Answer:** RAG patterns include basic retrieve-then-generate, hybrid retrieval, reranking, hierarchical retrieval, corrective retrieval, agentic retrieval and multimodal retrieval. The names describe workflow variations, not mutually exclusive model families.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- RAG patterns include basic retrieve-then-generate, hybrid retrieval, reranking, hierarchical retrieval, corrective retrieval, agentic retrieval and multimodal retrieval. The names describe workflow variations, not mutually exclusive model families.
- Understand why external evidence is needed and how it changes the model request.
