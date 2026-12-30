---
id: c12-t005
title: "What are the main components of RAG?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-are-the-main-components-of-rag]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t004]
related: [c12-t006]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What are the main components of RAG?**

## Technical Definition

Core RAG components include data connectors, document parsers, chunkers, embedding models, indexes or search services, retrievers, optional rerankers, context builders, an LLM and evaluation and security controls.

## Detailed Explanation

Core RAG components include data connectors, document parsers, chunkers, embedding models, indexes or search services, retrievers, optional rerankers, context builders, an LLM and evaluation and security controls.

**RAG engineering context:** Understand why external evidence is needed and how it changes the model request.

## Simple Explanation

A PDF parser extracts text, a vector index stores chunk embeddings, and a retriever supplies relevant chunks to the model.

## Why It Matters

Understand why external evidence is needed and how it changes the model request. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Core RAG components include data connectors, document parsers, chunkers, embedding models, indexes or search services, retrievers, optional rerankers, context builders, an LLM and evaluation and security controls.
3. **Result:** A PDF parser extracts text, a vector index stores chunk embeddings, and a retriever supplies relevant chunks to the model.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

Concept map for **What are the main components of RAG?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Retrieval-Augmented Generation (RAG)<br/>module: RAG Fundamentals"] --> T(["What are the main components<br/>of RAG?"])
  T --> D["What it is<br/>Core RAG components include data<br/>connectors, document parsers,<br/>chunkers, embedding models,<br/>indexes or search services ..."]
  T --> W["Why it matters<br/>Understand why external evidence<br/>is needed and how it changes the<br/>model request."]
  D --> E["Real example<br/>A PDF parser extracts text, a<br/>vector index stores chunk<br/>embeddings, and a retriever<br/>supplies relevant chunks ..."]
  D --> M["Watch out<br/>Treating an embedding similarity<br/>score as proof that an answer is<br/>correct."]
```

## Real-World Example

A PDF parser extracts text, a vector index stores chunk embeddings, and a retriever supplies relevant chunks to the model.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What are the main components of RAG?
> level: Basic | type: Definition

Core RAG components include data connectors, document parsers, chunkers, embedding models, indexes or search services, retrievers, optional rerankers, context builders, an LLM and evaluation and security controls.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

A PDF parser extracts text, a vector index stores chunk embeddings, and a retriever supplies relevant chunks to the model.

## Check Your Understanding

<details>
<summary>What is the main idea behind what are the main components of rag?</summary>

**Answer:** Core RAG components include data connectors, document parsers, chunkers, embedding models, indexes or search services, retrievers, optional rerankers, context builders, an LLM and evaluation and security controls.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Core RAG components include data connectors, document parsers, chunkers, embedding models, indexes or search services, retrievers, optional rerankers, context builders, an LLM and evaluation and security controls.
- Understand why external evidence is needed and how it changes the model request.
