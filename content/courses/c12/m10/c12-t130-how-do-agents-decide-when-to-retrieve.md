---
id: c12-t130
title: "How do agents decide when to retrieve?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, how-do-agents-decide-when-to-retrieve]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t129]
related: [c12-t131]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**How do agents decide when to retrieve?**

## Technical Definition

**How do agents decide when to retrieve** is the topic of this RAG workflow lesson. Its implementation must be defined in terms of the source data, retrieval behavior, evidence handling and security requirements rather than inferred from the topic name alone.

## Detailed Explanation

**How do agents decide when to retrieve** is the topic of this RAG workflow lesson. Its implementation must be defined in terms of the source data, retrieval behavior, evidence handling and security requirements rather than inferred from the topic name alone.

**RAG engineering context:** Add advanced retrieval workflows only when simpler retrieval fails evaluation.

## Simple Explanation

For a support-knowledge assistant, examine how how do agents decide when to retrieve changes which authorized source passages are found and whether the answer can be verified.

## Why It Matters

Add advanced retrieval workflows only when simpler retrieval fails evaluation. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** **How do agents decide when to retrieve** is the topic of this RAG workflow lesson. Its implementation must be defined in terms of the source data, retrieval behavior, evidence handling and security requirements rather than inferred from the topic name alone.
3. **Result:** For a support-knowledge assistant, examine how how do agents decide when to retrieve changes which authorized source passages are found and whether the answer can be verified.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

Concept map for **How do agents decide when to retrieve?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Retrieval-Augmented Generation (RAG)<br/>module: Advanced RAG"] --> T(["How do agents decide when to<br/>retrieve?"])
  T --> D["What it is<br/>How do agents decide when to<br/>retrieve is the topic of this RAG<br/>workflow lesson."]
  T --> W["Why it matters<br/>Add advanced retrieval workflows<br/>only when simpler retrieval fails<br/>evaluation."]
  D --> E["Real example<br/>For a support-knowledge assistant,<br/>examine how how do agents decide<br/>when to retrieve changes which<br/>authorized ..."]
  D --> M["Watch out<br/>Treating an embedding similarity<br/>score as proof that an answer is<br/>correct."]
```

## Real-World Example

For a support-knowledge assistant, examine how how do agents decide when to retrieve changes which authorized source passages are found and whether the answer can be verified.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: How do agents decide when to retrieve?
> level: Basic | type: Definition

**How do agents decide when to retrieve** is the topic of this RAG workflow lesson. Its implementation must be defined in terms of the source data, retrieval behavior, evidence handling and security requirements rather than inferred from the topic name alone.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

For a support-knowledge assistant, examine how how do agents decide when to retrieve changes which authorized source passages are found and whether the answer can be verified.

## Check Your Understanding

<details>
<summary>What is the main idea behind how do agents decide when to retrieve?</summary>

**Answer:** **How do agents decide when to retrieve** is the topic of this RAG workflow lesson. Its implementation must be defined in terms of the source data, retrieval behavior, evidence handling and security requirements rather than inferred from the topic name alone.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- **How do agents decide when to retrieve** is the topic of this RAG workflow lesson. Its implementation must be defined in terms of the source data, retrieval behavior, evidence handling and security requirements rather than inferred from the topic name alone.
- Add advanced retrieval workflows only when simpler retrieval fails evaluation.
