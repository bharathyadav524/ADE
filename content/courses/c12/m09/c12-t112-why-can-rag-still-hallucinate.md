---
id: c12-t112
title: "Why can RAG still hallucinate?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, why-can-rag-still-hallucinate]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t111]
related: [c12-t113]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**Why can RAG still hallucinate?**

## Technical Definition

**Why can RAG still hallucinate** is the topic of this RAG workflow lesson. Its implementation must be defined in terms of the source data, retrieval behavior, evidence handling and security requirements rather than inferred from the topic name alone.

## Detailed Explanation

**Why can RAG still hallucinate** is the topic of this RAG workflow lesson. Its implementation must be defined in terms of the source data, retrieval behavior, evidence handling and security requirements rather than inferred from the topic name alone.

**RAG engineering context:** Require support for claims and abstain when evidence is missing.

## Simple Explanation

For a support-knowledge assistant, examine how why can rag still hallucinate changes which authorized source passages are found and whether the answer can be verified.

## Why It Matters

Require support for claims and abstain when evidence is missing. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** **Why can RAG still hallucinate** is the topic of this RAG workflow lesson. Its implementation must be defined in terms of the source data, retrieval behavior, evidence handling and security requirements rather than inferred from the topic name alone.
3. **Result:** For a support-knowledge assistant, examine how why can rag still hallucinate changes which authorized source passages are found and whether the answer can be verified.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

Concept map for **Why can RAG still hallucinate?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Retrieval-Augmented Generation (RAG)<br/>module: Answer Generation"] --> T(["Why can RAG still<br/>hallucinate?"])
  T --> D["What it is<br/>Why can RAG still hallucinate is<br/>the topic of this RAG workflow<br/>lesson."]
  T --> W["Why it matters<br/>Require support for claims and<br/>abstain when evidence is missing."]
  D --> E["Real example<br/>For a support-knowledge assistant,<br/>examine how why can rag still<br/>hallucinate changes which<br/>authorized source ..."]
  D --> M["Watch out<br/>Treating an embedding similarity<br/>score as proof that an answer is<br/>correct."]
```

## Real-World Example

For a support-knowledge assistant, examine how why can rag still hallucinate changes which authorized source passages are found and whether the answer can be verified.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: Why can RAG still hallucinate?
> level: Basic | type: Definition

**Why can RAG still hallucinate** is the topic of this RAG workflow lesson. Its implementation must be defined in terms of the source data, retrieval behavior, evidence handling and security requirements rather than inferred from the topic name alone.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

For a support-knowledge assistant, examine how why can rag still hallucinate changes which authorized source passages are found and whether the answer can be verified.

## Check Your Understanding

<details>
<summary>What is the main idea behind why can rag still hallucinate?</summary>

**Answer:** **Why can RAG still hallucinate** is the topic of this RAG workflow lesson. Its implementation must be defined in terms of the source data, retrieval behavior, evidence handling and security requirements rather than inferred from the topic name alone.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- **Why can RAG still hallucinate** is the topic of this RAG workflow lesson. Its implementation must be defined in terms of the source data, retrieval behavior, evidence handling and security requirements rather than inferred from the topic name alone.
- Require support for claims and abstain when evidence is missing.
