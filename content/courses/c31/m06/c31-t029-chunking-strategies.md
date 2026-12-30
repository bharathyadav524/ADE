---
id: c31-t029
title: "Chunking strategies"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai-search, rag, chunking-strategies]
objectives:
  - "Explain Chunking strategies in an interview."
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

**Chunking strategies**

## Short Interview Definition

Chunking splits documents into retrieval units with enough context and provenance for accurate answers.

## Technical Definition

Use layout-aware boundaries, overlap only where useful, retain title/page/parent ID and evaluate chunk sizes against query types.

## Detailed Explanation

**Definition:** Chunking splits documents into retrieval units with enough context and provenance for accurate answers.

**Internals:** Use layout-aware boundaries, overlap only where useful, retain title/page/parent ID and evaluate chunk sizes against query types.

**Practical application:** Keep policy section headings and table headers attached to their text.

**Key trade-off:** Splitting tables mid-row or producing tiny context-free chunks.

## Simple Explanation

Chunking splits documents into retrieval units with enough context and provenance for accurate answers. Think of search as finding a few trustworthy passages from many documents, while keeping their source and access rules intact.

## Why It Matters

Keep policy section headings and table headers attached to their text. Search quality and security determine whether an enterprise RAG answer can be trusted.

## How It Works Internally

1. Define the source data, schema, user identity and expected query.
2. Use layout-aware boundaries, overlap only where useful, retain title/page/parent ID and evaluate chunk sizes against query types.
3. Return ranked documents with source IDs and permitted metadata.
4. Measure recall, latency and authorization behavior before production.

## Visual Explanation

This diagram shows how **Chunking strategies** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  DOC["10-page policy"] --> F["fixed-size: 500 tokens, 50 overlap"]
  DOC --> S["semantic / heading-based chunks"]
  F --> C1["chunk 1"]
  F --> C2["chunk 2 (overlaps chunk 1)"]
  S --> C3["'Leave policy' section"]
  C1 & C2 & C3 --> M["each chunk keeps doc_id, page, heading"]
```

## Real-World Example

Keep policy section headings and table headers attached to their text.

## Common Mistakes

- Splitting tables mid-row or producing tiny context-free chunks.
- Deploying without an evaluation dataset or a deletion/permission-change process.

## Troubleshooting

**Symptom:** Splitting tables mid-row or producing tiny context-free chunks.

Inspect indexer execution history, document count, query request, field attributes, vector dimensions and filters. Compare retrieved IDs with the expected authorized gold documents; verify source updates and ACL changes.

## Interview Questions

### Q: Chunking strategies?
> level: Basic | type: Definition

Chunking splits documents into retrieval units with enough context and provenance for accurate answers.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Use layout-aware boundaries, overlap only where useful, retain title/page/parent ID and evaluate chunk sizes against query types.

### Q: How would you apply it securely in production?
> level: Advanced | type: Scenario-based

Keep policy section headings and table headers attached to their text. **Avoid:** Splitting tables mid-row or producing tiny context-free chunks.

## Check Your Understanding

<details>
<summary>What is the main risk with chunking strategies?</summary>

**Answer:** Splitting tables mid-row or producing tiny context-free chunks.

</details>

## Practice

1. Compare 300-, 600- and 1000-token chunks on a test set.
2. Define a relevance and security test for this feature.

## Summary

- Chunking splits documents into retrieval units with enough context and provenance for accurate answers.
- Use layout-aware boundaries, overlap only where useful, retain title/page/parent ID and evaluate chunk sizes against query types.
- **Avoid:** Splitting tables mid-row or producing tiny context-free chunks.
