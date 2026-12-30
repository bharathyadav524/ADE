---
id: c12-t011
title: "What is RAG architecture?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-rag-architecture]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t010]
related: [c12-t012]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is RAG architecture?**

## Technical Definition

RAG architecture separates an offline indexing path from an online query path. Both connect through a versioned searchable index and document metadata.

## Detailed Explanation

RAG architecture separates an offline indexing path from an online query path. Both connect through a versioned searchable index and document metadata.

**RAG engineering context:** Separate offline indexing from online retrieval, with versioning and authorization.

## Simple Explanation

Offline: document → parse → chunk → embed → index. Online: question → search → context → LLM → cited answer.

## Why It Matters

Separate offline indexing from online retrieval, with versioning and authorization. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** RAG architecture separates an offline indexing path from an online query path. Both connect through a versioned searchable index and document metadata.
3. **Result:** Offline: document → parse → chunk → embed → index. Online: question → search → context → LLM → cited answer.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is RAG architecture?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph ING["Indexing (offline)"]
    DOCS[("documents")] --> CH["chunk"] --> EMB["embed"] --> VDB[("vector index")]
  end
  subgraph QRY["Answering (online)"]
    Q["user question"] --> QE["embed query"] --> RET["retrieve top-k chunks"]
    VDB --> RET
    RET --> RR["rerank"] --> PR["prompt = question + chunks"] --> LLM["LLM"] --> A["answer with citations"]
  end
```

## Real-World Example

Offline: document → parse → chunk → embed → index. Online: question → search → context → LLM → cited answer.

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

### Q: What is RAG architecture?
> level: Basic | type: Definition

RAG architecture separates an offline indexing path from an online query path. Both connect through a versioned searchable index and document metadata.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

Offline: document → parse → chunk → embed → index. Online: question → search → context → LLM → cited answer.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is rag architecture?</summary>

**Answer:** RAG architecture separates an offline indexing path from an online query path. Both connect through a versioned searchable index and document metadata.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- RAG architecture separates an offline indexing path from an online query path. Both connect through a versioned searchable index and document metadata.
- Separate offline indexing from online retrieval, with versioning and authorization.
