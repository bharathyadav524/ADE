---
id: c31-t009
title: "Vector fields"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai-search, rag, vector-fields]
objectives:
  - "Explain Vector fields in an interview."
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

**Vector fields**

## Short Interview Definition

Vector fields store embeddings as numeric arrays with fixed dimensions and a configured vector search profile.

## Technical Definition

An embedding model produces floats; index algorithm (such as HNSW or exhaustive KNN) and metric govern nearest-neighbor search.

## Detailed Explanation

**Definition:** Vector fields store embeddings as numeric arrays with fixed dimensions and a configured vector search profile.

**Internals:** An embedding model produces floats; index algorithm (such as HNSW or exhaustive KNN) and metric govern nearest-neighbor search.

**Practical application:** Store 1536-dimensional embeddings only when the chosen model outputs that size.

**Key trade-off:** Mixing model dimensions or distance metrics between query and index.

## Simple Explanation

Vector fields store embeddings as numeric arrays with fixed dimensions and a configured vector search profile. Think of search as finding a few trustworthy passages from many documents, while keeping their source and access rules intact.

## Why It Matters

Store 1536-dimensional embeddings only when the chosen model outputs that size. Search quality and security determine whether an enterprise RAG answer can be trusted.

## How It Works Internally

1. Define the source data, schema, user identity and expected query.
2. An embedding model produces floats; index algorithm (such as HNSW or exhaustive KNN) and metric govern nearest-neighbor search.
3. Return ranked documents with source IDs and permitted metadata.
4. Measure recall, latency and authorization behavior before production.

## Visual Explanation

Concept map for **Vector fields**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure AI Search<br/>module: Indexes"] --> T(["Vector fields"])
  T --> D["What it is<br/>An embedding model produces<br/>floats, index algorithm (such as<br/>HNSW or exhaustive KNN) and metric<br/>govern nearest-neighbor ..."]
  T --> W["Why it matters<br/>Store 1536-dimensional embeddings<br/>only when the chosen model outputs<br/>that size."]
  D --> E["Real example<br/>Store 1536-dimensional embeddings<br/>only when the chosen model outputs<br/>that size."]
  D --> M["Watch out<br/>Mixing model dimensions or<br/>distance metrics between query and<br/>index."]
```

## Real-World Example

Store 1536-dimensional embeddings only when the chosen model outputs that size.

## Platform Syntax Reference

```json
{"name":"contentVector","type":"Collection(Edm.Single)","searchable":true,"dimensions":1536,"vectorSearchProfile":"hnsw-profile"}
```

**Reference only:** API versions, index schema and model dimensions must match your service.

## Common Mistakes

- Mixing model dimensions or distance metrics between query and index.
- Deploying without an evaluation dataset or a deletion/permission-change process.

## Troubleshooting

**Symptom:** Mixing model dimensions or distance metrics between query and index.

Inspect indexer execution history, document count, query request, field attributes, vector dimensions and filters. Compare retrieved IDs with the expected authorized gold documents; verify source updates and ACL changes.

## Interview Questions

### Q: Vector fields?
> level: Basic | type: Definition

Vector fields store embeddings as numeric arrays with fixed dimensions and a configured vector search profile.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

An embedding model produces floats; index algorithm (such as HNSW or exhaustive KNN) and metric govern nearest-neighbor search.

### Q: How would you apply it securely in production?
> level: Advanced | type: Scenario-based

Store 1536-dimensional embeddings only when the chosen model outputs that size. **Avoid:** Mixing model dimensions or distance metrics between query and index.

## Check Your Understanding

<details>
<summary>What is the main risk with vector fields?</summary>

**Answer:** Mixing model dimensions or distance metrics between query and index.

</details>

## Practice

1. Validate vector length and compare cosine similarity results.
2. Define a relevance and security test for this feature.

## Summary

- Vector fields store embeddings as numeric arrays with fixed dimensions and a configured vector search profile.
- An embedding model produces floats; index algorithm (such as HNSW or exhaustive KNN) and metric govern nearest-neighbor search.
- **Avoid:** Mixing model dimensions or distance metrics between query and index.
