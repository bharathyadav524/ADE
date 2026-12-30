---
id: c12-t007
title: "What are the advantages and limitations of RAG?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-are-the-advantages-and-limitations-of-rag]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t006]
related: [c12-t008]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What are the advantages and limitations of RAG?**

## Technical Definition

RAG offers freshness, domain customization and source citations without necessarily changing model weights; limitations include retrieval misses, stale indexes, added latency, context-window limits and prompt-injection risks.

## Detailed Explanation

RAG offers freshness, domain customization and source citations without necessarily changing model weights; limitations include retrieval misses, stale indexes, added latency, context-window limits and prompt-injection risks.

**RAG engineering context:** Understand why external evidence is needed and how it changes the model request.

## Simple Explanation

A missing document in the index can still cause an unsupported answer despite a well-written prompt.

## Why It Matters

Understand why external evidence is needed and how it changes the model request. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** RAG offers freshness, domain customization and source citations without necessarily changing model weights; limitations include retrieval misses, stale indexes, added latency, context-window limits and prompt-injection risks.
3. **Result:** A missing document in the index can still cause an unsupported answer despite a well-written prompt.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

Concept map for **What are the advantages and limitations of RAG?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Retrieval-Augmented Generation (RAG)<br/>module: RAG Fundamentals"] --> T(["What are the advantages and<br/>limitations of RAG?"])
  T --> D["What it is<br/>RAG offers freshness, domain<br/>customization and source citations<br/>without necessarily changing model<br/>weights, limitations ..."]
  T --> W["Why it matters<br/>Understand why external evidence<br/>is needed and how it changes the<br/>model request."]
  D --> E["Real example<br/>A missing document in the index<br/>can still cause an unsupported<br/>answer despite a well-written<br/>prompt."]
  D --> M["Watch out<br/>Treating an embedding similarity<br/>score as proof that an answer is<br/>correct."]
```

## Real-World Example

A missing document in the index can still cause an unsupported answer despite a well-written prompt.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What are the advantages and limitations of RAG?
> level: Basic | type: Definition

RAG offers freshness, domain customization and source citations without necessarily changing model weights; limitations include retrieval misses, stale indexes, added latency, context-window limits and prompt-injection risks.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

A missing document in the index can still cause an unsupported answer despite a well-written prompt.

## Check Your Understanding

<details>
<summary>What is the main idea behind what are the advantages and limitations of rag?</summary>

**Answer:** RAG offers freshness, domain customization and source citations without necessarily changing model weights; limitations include retrieval misses, stale indexes, added latency, context-window limits and prompt-injection risks.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- RAG offers freshness, domain customization and source citations without necessarily changing model weights; limitations include retrieval misses, stale indexes, added latency, context-window limits and prompt-injection risks.
- Understand why external evidence is needed and how it changes the model request.
