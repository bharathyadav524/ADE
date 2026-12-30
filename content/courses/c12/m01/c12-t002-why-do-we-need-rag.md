---
id: c12-t002
title: "Why do we need RAG?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, why-do-we-need-rag]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t001]
related: [c12-t003]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**Why do we need RAG?**

## Technical Definition

RAG addresses limitations of relying only on pretrained model knowledge by bringing current, private or domain-specific evidence into the request context. It still depends on accurate retrieval and answer verification.

## Detailed Explanation

RAG addresses limitations of relying only on pretrained model knowledge by bringing current, private or domain-specific evidence into the request context. It still depends on accurate retrieval and answer verification.

**RAG engineering context:** Understand why external evidence is needed and how it changes the model request.

## Simple Explanation

A model cannot know a newly revised internal policy unless the application retrieves or otherwise supplies that policy.

## Why It Matters

Understand why external evidence is needed and how it changes the model request. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** RAG addresses limitations of relying only on pretrained model knowledge by bringing current, private or domain-specific evidence into the request context. It still depends on accurate retrieval and answer verification.
3. **Result:** A model cannot know a newly revised internal policy unless the application retrieves or otherwise supplies that policy.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

Concept map for **Why do we need RAG?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Retrieval-Augmented Generation (RAG)<br/>module: RAG Fundamentals"] --> T(["Why do we need RAG?"])
  T --> D["What it is<br/>RAG addresses limitations of<br/>relying only on pretrained model<br/>knowledge by bringing current,<br/>private or domain-specific ..."]
  T --> W["Why it matters<br/>Understand why external evidence<br/>is needed and how it changes the<br/>model request."]
  D --> E["Real example<br/>A model cannot know a newly<br/>revised internal policy unless the<br/>application retrieves or otherwise<br/>supplies ..."]
  D --> M["Watch out<br/>Treating an embedding similarity<br/>score as proof that an answer is<br/>correct."]
```

## Real-World Example

A model cannot know a newly revised internal policy unless the application retrieves or otherwise supplies that policy.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: Why do we need RAG?
> level: Basic | type: Definition

RAG addresses limitations of relying only on pretrained model knowledge by bringing current, private or domain-specific evidence into the request context. It still depends on accurate retrieval and answer verification.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

A model cannot know a newly revised internal policy unless the application retrieves or otherwise supplies that policy.

## Check Your Understanding

<details>
<summary>What is the main idea behind why do we need rag?</summary>

**Answer:** RAG addresses limitations of relying only on pretrained model knowledge by bringing current, private or domain-specific evidence into the request context. It still depends on accurate retrieval and answer verification.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- RAG addresses limitations of relying only on pretrained model knowledge by bringing current, private or domain-specific evidence into the request context. It still depends on accurate retrieval and answer verification.
- Understand why external evidence is needed and how it changes the model request.
