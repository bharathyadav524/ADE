---
id: c31-t022
title: "Hybrid search"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai-search, rag, hybrid-search]
objectives:
  - "Explain Hybrid search in an interview."
  - "Apply secure, relevant retrieval in enterprise RAG."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 31 review draft.
---
## Interview Question

**Hybrid search**

## Short Interview Definition

Hybrid search runs keyword and vector retrieval together, then fuses their rankings.

## Technical Definition

Azure AI Search combines BM25 and vector result lists with reciprocal rank fusion before optional semantic reranking.

## Detailed Explanation

**Definition:** Hybrid search runs keyword and vector retrieval together, then fuses their rankings.

**Internals:** Azure AI Search combines BM25 and vector result lists with reciprocal rank fusion before optional semantic reranking.

**Practical application:** Retrieve both exact error codes and conceptual troubleshooting passages.

**Key trade-off:** Using hybrid without tenant filters or evaluating each retrieval leg.

## Simple Explanation

Hybrid search runs keyword and vector retrieval together, then fuses their rankings. Think of search as finding a few trustworthy passages from many documents, while keeping their source and access rules intact.

## Why It Matters

Retrieve both exact error codes and conceptual troubleshooting passages. Search quality and security determine whether an enterprise RAG answer can be trusted.

## How It Works Internally

1. Define the source data, schema, user identity and expected query.
2. Azure AI Search combines BM25 and vector result lists with reciprocal rank fusion before optional semantic reranking.
3. Return ranked documents with source IDs and permitted metadata.
4. Measure recall, latency and authorization behavior before production.

## Visual Explanation

This diagram shows how **Hybrid search** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Q["query"] --> BM["BM25 keyword search"]
  Q --> VS["vector search"]
  BM --> L1["ranked list A"]
  VS --> L2["ranked list B"]
  L1 & L2 --> RRF["Reciprocal Rank Fusion<br/>score = sum 1 / (k + rank)"]
  RRF --> TOP["fused top-k"]
```

## Real-World Example

Retrieve both exact error codes and conceptual troubleshooting passages.

## Platform Syntax Reference

```json
{"search":"password reset","vectorQueries":[{"kind":"text","text":"cannot sign in","fields":"contentVector","k":20}]}
```

**Reference only:** API versions, index schema and model dimensions must match your service.

## Common Mistakes

- Using hybrid without tenant filters or evaluating each retrieval leg.
- Deploying without an evaluation dataset or a deletion/permission-change process.

## Troubleshooting

**Symptom:** Using hybrid without tenant filters or evaluating each retrieval leg.

Inspect indexer execution history, document count, query request, field attributes, vector dimensions and filters. Compare retrieved IDs with the expected authorized gold documents; verify source updates and ACL changes.

## Interview Questions

### Q: Hybrid search?
> level: Basic | type: Definition

Hybrid search runs keyword and vector retrieval together, then fuses their rankings.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Azure AI Search combines BM25 and vector result lists with reciprocal rank fusion before optional semantic reranking.

### Q: How would you apply it securely in production?
> level: Advanced | type: Scenario-based

Retrieve both exact error codes and conceptual troubleshooting passages. **Avoid:** Using hybrid without tenant filters or evaluating each retrieval leg.

## Check Your Understanding

<details>
<summary>What is the main risk with hybrid search?</summary>

**Answer:** Using hybrid without tenant filters or evaluating each retrieval leg.

</details>

## Practice

1. Compare keyword, vector and hybrid results on 20 queries.
2. Define a relevance and security test for this feature.

## Summary

- Hybrid search runs keyword and vector retrieval together, then fuses their rankings.
- Azure AI Search combines BM25 and vector result lists with reciprocal rank fusion before optional semantic reranking.
- **Avoid:** Using hybrid without tenant filters or evaluating each retrieval leg.
