---
id: c12-t113
title: "What is answer abstention?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-answer-abstention]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t112]
related: [c12-t114]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is answer abstention?**

## Technical Definition

Answer abstention is declining to provide a factual answer when available evidence is missing, contradictory or below a defined confidence threshold.

## Detailed Explanation

Answer abstention is declining to provide a factual answer when available evidence is missing, contradictory or below a defined confidence threshold.

**RAG engineering context:** Require support for claims and abstain when evidence is missing.

## Simple Explanation

Say “I could not find the approved procedure” rather than inventing steps.

## Why It Matters

Require support for claims and abstain when evidence is missing. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Answer abstention is declining to provide a factual answer when available evidence is missing, contradictory or below a defined confidence threshold.
3. **Result:** Say “I could not find the approved procedure” rather than inventing steps.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

Concept map for **What is answer abstention?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Retrieval-Augmented Generation (RAG)<br/>module: Answer Generation"] --> T(["What is answer abstention?"])
  T --> D["What it is<br/>Answer abstention is declining to<br/>provide a factual answer when<br/>available evidence is missing,<br/>contradictory or below a ..."]
  T --> W["Why it matters<br/>Require support for claims and<br/>abstain when evidence is missing."]
  D --> E["Real example<br/>Say “I could not find the approved<br/>procedure” rather than inventing<br/>steps."]
  D --> M["Watch out<br/>Treating an embedding similarity<br/>score as proof that an answer is<br/>correct."]
```

## Real-World Example

Say “I could not find the approved procedure” rather than inventing steps.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is answer abstention?
> level: Basic | type: Definition

Answer abstention is declining to provide a factual answer when available evidence is missing, contradictory or below a defined confidence threshold.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

Say “I could not find the approved procedure” rather than inventing steps.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is answer abstention?</summary>

**Answer:** Answer abstention is declining to provide a factual answer when available evidence is missing, contradictory or below a defined confidence threshold.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Answer abstention is declining to provide a factual answer when available evidence is missing, contradictory or below a defined confidence threshold.
- Require support for claims and abstain when evidence is missing.
