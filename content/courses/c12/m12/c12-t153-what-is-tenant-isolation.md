---
id: c12-t153
title: "What is tenant isolation?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-tenant-isolation]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t152]
related: [c12-t154]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is tenant isolation?**

## Technical Definition

Tenant isolation separates customers’ data, indexes, identities and authorization boundaries so one tenant cannot retrieve another tenant’s documents.

## Detailed Explanation

Tenant isolation separates customers’ data, indexes, identities and authorization boundaries so one tenant cannot retrieve another tenant’s documents.

**RAG engineering context:** Enforce authorization before retrieval, monitor the system and propagate deletions.

## Simple Explanation

Tenant A’s query cannot return Tenant B’s indexed policy files.

## Why It Matters

Enforce authorization before retrieval, monitor the system and propagate deletions. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Tenant isolation separates customers’ data, indexes, identities and authorization boundaries so one tenant cannot retrieve another tenant’s documents.
3. **Result:** Tenant A’s query cannot return Tenant B’s indexed policy files.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

Concept map for **What is tenant isolation?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Retrieval-Augmented Generation (RAG)<br/>module: Security & Production"] --> T(["What is tenant isolation?"])
  T --> D["What it is<br/>Tenant isolation separates<br/>customers’ data, indexes,<br/>identities and authorization<br/>boundaries so one tenant cannot<br/>..."]
  T --> W["Why it matters<br/>Enforce authorization before<br/>retrieval, monitor the system and<br/>propagate deletions."]
  D --> E["Real example<br/>Tenant A’s query cannot return<br/>Tenant B’s indexed policy files."]
  D --> M["Watch out<br/>Treating an embedding similarity<br/>score as proof that an answer is<br/>correct."]
```

## Real-World Example

Tenant A’s query cannot return Tenant B’s indexed policy files.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is tenant isolation?
> level: Basic | type: Definition

Tenant isolation separates customers’ data, indexes, identities and authorization boundaries so one tenant cannot retrieve another tenant’s documents.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

Tenant A’s query cannot return Tenant B’s indexed policy files.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is tenant isolation?</summary>

**Answer:** Tenant isolation separates customers’ data, indexes, identities and authorization boundaries so one tenant cannot retrieve another tenant’s documents.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Tenant isolation separates customers’ data, indexes, identities and authorization boundaries so one tenant cannot retrieve another tenant’s documents.
- Enforce authorization before retrieval, monitor the system and propagate deletions.
