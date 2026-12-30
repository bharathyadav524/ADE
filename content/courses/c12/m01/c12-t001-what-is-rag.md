---
id: c12-t001
title: "What is RAG?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-rag]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: []
related: [c12-t002]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is RAG?**

## Technical Definition

Retrieval-Augmented Generation (RAG) is an application architecture that retrieves relevant external information and supplies it as context to a generative model before producing an answer. Retrieval does not by itself retrain model parameters.

## Detailed Explanation

Retrieval-Augmented Generation (RAG) is an application architecture that retrieves relevant external information and supplies it as context to a generative model before producing an answer. Retrieval does not by itself retrain model parameters.

**RAG engineering context:** Understand why external evidence is needed and how it changes the model request.

## Simple Explanation

An IT assistant retrieves a current VPN troubleshooting document and answers using the relevant passage and its source.

## Why It Matters

Understand why external evidence is needed and how it changes the model request. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Retrieval-Augmented Generation (RAG) is an application architecture that retrieves relevant external information and supplies it as context to a generative model before producing an answer. Retrieval does not by itself retrain model parameters.
3. **Result:** An IT assistant retrieves a current VPN troubleshooting document and answers using the relevant passage and its source.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is RAG?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

An IT assistant retrieves a current VPN troubleshooting document and answers using the relevant passage and its source.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is RAG?
> level: Basic | type: Definition

Retrieval-Augmented Generation (RAG) is an application architecture that retrieves relevant external information and supplies it as context to a generative model before producing an answer. Retrieval does not by itself retrain model parameters.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

An IT assistant retrieves a current VPN troubleshooting document and answers using the relevant passage and its source.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is rag?</summary>

**Answer:** Retrieval-Augmented Generation (RAG) is an application architecture that retrieves relevant external information and supplies it as context to a generative model before producing an answer. Retrieval does not by itself retrain model parameters.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Retrieval-Augmented Generation (RAG) is an application architecture that retrieves relevant external information and supplies it as context to a generative model before producing an answer. Retrieval does not by itself retrain model parameters.
- Understand why external evidence is needed and how it changes the model request.
