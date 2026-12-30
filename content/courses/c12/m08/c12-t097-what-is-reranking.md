---
id: c12-t097
title: "What is reranking?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-reranking]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t096]
related: [c12-t098]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is reranking?**

## Technical Definition

Reranking reorders an initial candidate set using a more expensive relevance model or additional features to improve the quality of the top results.

## Detailed Explanation

Reranking reorders an initial candidate set using a more expensive relevance model or additional features to improve the quality of the top results.

**RAG engineering context:** Rerank candidates and assemble nonduplicated authorized context.

## Simple Explanation

Retrieve 30 chunks quickly, then use a cross-encoder to select the best five.

## Why It Matters

Rerank candidates and assemble nonduplicated authorized context. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Reranking reorders an initial candidate set using a more expensive relevance model or additional features to improve the quality of the top results.
3. **Result:** Retrieve 30 chunks quickly, then use a cross-encoder to select the best five.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is reranking?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R["top 50 from fast retrieval"] --> CE["cross-encoder reranker<br/>reads query + chunk together"]
  CE --> T["top 5 most relevant"]
  T --> LLM["LLM context"]
```

## Real-World Example

Retrieve 30 chunks quickly, then use a cross-encoder to select the best five.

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

### Q: What is reranking?
> level: Basic | type: Definition

Reranking reorders an initial candidate set using a more expensive relevance model or additional features to improve the quality of the top results.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

Retrieve 30 chunks quickly, then use a cross-encoder to select the best five.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is reranking?</summary>

**Answer:** Reranking reorders an initial candidate set using a more expensive relevance model or additional features to improve the quality of the top results.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Reranking reorders an initial candidate set using a more expensive relevance model or additional features to improve the quality of the top results.
- Rerank candidates and assemble nonduplicated authorized context.
