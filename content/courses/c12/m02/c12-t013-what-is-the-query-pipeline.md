---
id: c12-t013
title: "What is the query pipeline?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-the-query-pipeline]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t012]
related: [c12-t014]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is the query pipeline?**

## Technical Definition

The query pipeline processes a user question by applying identity and filters, retrieving candidates, optionally reranking, assembling authorized evidence and generating a response.

## Detailed Explanation

The query pipeline processes a user question by applying identity and filters, retrieving candidates, optionally reranking, assembling authorized evidence and generating a response.

**RAG engineering context:** Separate offline indexing from online retrieval, with versioning and authorization.

## Simple Explanation

A user asks about VPN access; the retriever searches only runbooks that user can read.

## Why It Matters

Separate offline indexing from online retrieval, with versioning and authorization. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** The query pipeline processes a user question by applying identity and filters, retrieving candidates, optionally reranking, assembling authorized evidence and generating a response.
3. **Result:** A user asks about VPN access; the retriever searches only runbooks that user can read.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

Concept map for **What is the query pipeline?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Retrieval-Augmented Generation (RAG)<br/>module: RAG Architecture"] --> T(["What is the query pipeline?"])
  T --> D["What it is<br/>The query pipeline processes a<br/>user question by applying identity<br/>and filters, retrieving<br/>candidates, optionally ..."]
  T --> W["Why it matters<br/>Separate offline indexing from<br/>online retrieval, with versioning<br/>and authorization."]
  D --> E["Real example<br/>A user asks about VPN access, the<br/>retriever searches only runbooks<br/>that user can read."]
  D --> M["Watch out<br/>Treating an embedding similarity<br/>score as proof that an answer is<br/>correct."]
```

## Real-World Example

A user asks about VPN access; the retriever searches only runbooks that user can read.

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

### Q: What is the query pipeline?
> level: Basic | type: Definition

The query pipeline processes a user question by applying identity and filters, retrieving candidates, optionally reranking, assembling authorized evidence and generating a response.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

A user asks about VPN access; the retriever searches only runbooks that user can read.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is the query pipeline?</summary>

**Answer:** The query pipeline processes a user question by applying identity and filters, retrieving candidates, optionally reranking, assembling authorized evidence and generating a response.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- The query pipeline processes a user question by applying identity and filters, retrieving candidates, optionally reranking, assembling authorized evidence and generating a response.
- Separate offline indexing from online retrieval, with versioning and authorization.
