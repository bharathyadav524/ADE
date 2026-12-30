---
id: c12-t008
title: "What is the difference between RAG and fine-tuning?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-the-difference-between-rag-and-fine-tuning]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t007]
related: [c12-t009]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is the difference between RAG and fine-tuning?**

## Technical Definition

RAG supplies external information at inference time, while fine-tuning changes model parameters through additional training. RAG is generally suited to changing facts; fine-tuning is often suited to behavior or task adaptation.

## Detailed Explanation

RAG supplies external information at inference time, while fine-tuning changes model parameters through additional training. RAG is generally suited to changing facts; fine-tuning is often suited to behavior or task adaptation.

**RAG engineering context:** Understand why external evidence is needed and how it changes the model request.

## Simple Explanation

Retrieve current policies with RAG; fine-tune a model for a repeated specialized response format.

## Why It Matters

Understand why external evidence is needed and how it changes the model request. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** RAG supplies external information at inference time, while fine-tuning changes model parameters through additional training. RAG is generally suited to changing facts; fine-tuning is often suited to behavior or task adaptation.
3. **Result:** Retrieve current policies with RAG; fine-tune a model for a repeated specialized response format.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

Concept map for **What is the difference between RAG and fine-tuning?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Retrieval-Augmented Generation (RAG)<br/>module: RAG Fundamentals"] --> T(["What is the difference<br/>between RAG and fine-tuning?"])
  T --> D["What it is<br/>RAG supplies external information<br/>at inference time, while<br/>fine-tuning changes model<br/>parameters through additional ..."]
  T --> W["Why it matters<br/>Understand why external evidence<br/>is needed and how it changes the<br/>model request."]
  D --> E["Real example<br/>Retrieve current policies with<br/>RAG, fine-tune a model for a<br/>repeated specialized response<br/>format."]
  D --> M["Watch out<br/>Treating an embedding similarity<br/>score as proof that an answer is<br/>correct."]
```

## Real-World Example

Retrieve current policies with RAG; fine-tune a model for a repeated specialized response format.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is the difference between RAG and fine-tuning?
> level: Basic | type: Definition

RAG supplies external information at inference time, while fine-tuning changes model parameters through additional training. RAG is generally suited to changing facts; fine-tuning is often suited to behavior or task adaptation.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

Retrieve current policies with RAG; fine-tune a model for a repeated specialized response format.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is the difference between rag and fine-tuning?</summary>

**Answer:** RAG supplies external information at inference time, while fine-tuning changes model parameters through additional training. RAG is generally suited to changing facts; fine-tuning is often suited to behavior or task adaptation.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- RAG supplies external information at inference time, while fine-tuning changes model parameters through additional training. RAG is generally suited to changing facts; fine-tuning is often suited to behavior or task adaptation.
- Understand why external evidence is needed and how it changes the model request.
