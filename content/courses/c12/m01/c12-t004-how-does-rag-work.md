---
id: c12-t004
title: "How does RAG work?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, how-does-rag-work]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t003]
related: [c12-t005]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**How does RAG work?**

## Technical Definition

A RAG system ingests and indexes documents, embeds or otherwise represents a query, retrieves relevant passages, assembles them with instructions, and asks a language model to generate an answer grounded in those passages.

## Detailed Explanation

A RAG system ingests and indexes documents, embeds or otherwise represents a query, retrieves relevant passages, assembles them with instructions, and asks a language model to generate an answer grounded in those passages.

**RAG engineering context:** Understand why external evidence is needed and how it changes the model request.

## Simple Explanation

Question → search authorized knowledge → retrieve chunks → assemble context → generate answer with citations.

## Why It Matters

Understand why external evidence is needed and how it changes the model request. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** A RAG system ingests and indexes documents, embeds or otherwise represents a query, retrieves relevant passages, assembles them with instructions, and asks a language model to generate an answer grounded in those passages.
3. **Result:** Question → search authorized knowledge → retrieve chunks → assemble context → generate answer with citations.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

Concept map for **How does RAG work?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Retrieval-Augmented Generation (RAG)<br/>module: RAG Fundamentals"] --> T(["How does RAG work?"])
  T --> D["What it is<br/>A RAG system ingests and indexes<br/>documents, embeds or otherwise<br/>represents a query, retrieves<br/>relevant passages ..."]
  T --> W["Why it matters<br/>Understand why external evidence<br/>is needed and how it changes the<br/>model request."]
  D --> E["Real example<br/>Question → search authorized<br/>knowledge → retrieve chunks →<br/>assemble context → generate answer<br/>with citations."]
  D --> M["Watch out<br/>Treating an embedding similarity<br/>score as proof that an answer is<br/>correct."]
```

## Real-World Example

Question → search authorized knowledge → retrieve chunks → assemble context → generate answer with citations.

## Architecture / Pseudocode

```text
1. Authenticate the requesting user.
2. Search only documents the user can access.
3. Rank and validate source passages.
4. Assemble a prompt with source IDs and evidence.
5. Generate an answer, verify citations and log diagnostics.
```

This is **pseudocode**, not a deployed service or an executed API call.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: How does RAG work?
> level: Basic | type: Definition

A RAG system ingests and indexes documents, embeds or otherwise represents a query, retrieves relevant passages, assembles them with instructions, and asks a language model to generate an answer grounded in those passages.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

Question → search authorized knowledge → retrieve chunks → assemble context → generate answer with citations.

## Check Your Understanding

<details>
<summary>What is the main idea behind how does rag work?</summary>

**Answer:** A RAG system ingests and indexes documents, embeds or otherwise represents a query, retrieves relevant passages, assembles them with instructions, and asks a language model to generate an answer grounded in those passages.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- A RAG system ingests and indexes documents, embeds or otherwise represents a query, retrieves relevant passages, assembles them with instructions, and asks a language model to generate an answer grounded in those passages.
- Understand why external evidence is needed and how it changes the model request.
