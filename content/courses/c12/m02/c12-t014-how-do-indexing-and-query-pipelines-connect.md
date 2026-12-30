---
id: c12-t014
title: "How do indexing and query pipelines connect?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, how-do-indexing-and-query-pipelines-connect]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t013]
related: [c12-t015]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**How do indexing and query pipelines connect?**

## Technical Definition

The indexing and query pipelines connect through compatible embedding representations, stable chunk IDs, source metadata and index versions. Changes to embedding models may require re-embedding and reindexing.

## Detailed Explanation

The indexing and query pipelines connect through compatible embedding representations, stable chunk IDs, source metadata and index versions. Changes to embedding models may require re-embedding and reindexing.

**RAG engineering context:** Separate offline indexing from online retrieval, with versioning and authorization.

## Simple Explanation

A query embedding from model version B should not be compared blindly against a vector index built with incompatible model A.

## Why It Matters

Separate offline indexing from online retrieval, with versioning and authorization. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** The indexing and query pipelines connect through compatible embedding representations, stable chunk IDs, source metadata and index versions. Changes to embedding models may require re-embedding and reindexing.
3. **Result:** A query embedding from model version B should not be compared blindly against a vector index built with incompatible model A.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

Concept map for **How do indexing and query pipelines connect?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Retrieval-Augmented Generation (RAG)<br/>module: RAG Architecture"] --> T(["How do indexing and query<br/>pipelines connect?"])
  T --> D["What it is<br/>The indexing and query pipelines<br/>connect through compatible<br/>embedding representations, stable<br/>chunk IDs, source ..."]
  T --> W["Why it matters<br/>Separate offline indexing from<br/>online retrieval, with versioning<br/>and authorization."]
  D --> E["Real example<br/>A query embedding from model<br/>version B should not be compared<br/>blindly against a vector index<br/>built with ..."]
  D --> M["Watch out<br/>Treating an embedding similarity<br/>score as proof that an answer is<br/>correct."]
```

## Real-World Example

A query embedding from model version B should not be compared blindly against a vector index built with incompatible model A.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: How do indexing and query pipelines connect?
> level: Basic | type: Definition

The indexing and query pipelines connect through compatible embedding representations, stable chunk IDs, source metadata and index versions. Changes to embedding models may require re-embedding and reindexing.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

A query embedding from model version B should not be compared blindly against a vector index built with incompatible model A.

## Check Your Understanding

<details>
<summary>What is the main idea behind how do indexing and query pipelines connect?</summary>

**Answer:** The indexing and query pipelines connect through compatible embedding representations, stable chunk IDs, source metadata and index versions. Changes to embedding models may require re-embedding and reindexing.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- The indexing and query pipelines connect through compatible embedding representations, stable chunk IDs, source metadata and index versions. Changes to embedding models may require re-embedding and reindexing.
- Separate offline indexing from online retrieval, with versioning and authorization.
