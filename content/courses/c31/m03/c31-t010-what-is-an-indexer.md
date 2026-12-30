---
id: c31-t010
title: "What is an indexer?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai-search, rag, what-is-an-indexer]
objectives:
  - "Explain What is an indexer? in an interview."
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

**What is an indexer?**

## Short Interview Definition

An indexer is a scheduled or on-demand pipeline that pulls supported source data into a search index.

## Technical Definition

It reads a data source, tracks change detection/deletion where supported, invokes skillsets and maps outputs to index fields.

## Detailed Explanation

**Definition:** An indexer is a scheduled or on-demand pipeline that pulls supported source data into a search index.

**Internals:** It reads a data source, tracks change detection/deletion where supported, invokes skillsets and maps outputs to index fields.

**Practical application:** Index documents from Azure Blob Storage nightly.

**Key trade-off:** Assuming deleted source files always disappear from the index without deletion detection.

## Simple Explanation

An indexer is a scheduled or on-demand pipeline that pulls supported source data into a search index. Think of search as finding a few trustworthy passages from many documents, while keeping their source and access rules intact.

## Why It Matters

Index documents from Azure Blob Storage nightly. Search quality and security determine whether an enterprise RAG answer can be trusted.

## How It Works Internally

1. Define the source data, schema, user identity and expected query.
2. It reads a data source, tracks change detection/deletion where supported, invokes skillsets and maps outputs to index fields.
3. Return ranked documents with source IDs and permitted metadata.
4. Measure recall, latency and authorization behavior before production.

## Visual Explanation

This diagram shows how **What is an indexer?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC[("Blob documents")] --> IXR["indexer (schedule)"]
  IXR --> CR["crack document"]
  CR --> SK1["OCR skill"] --> SK2["split skill (chunks)"] --> SK3["embedding skill"]
  SK3 --> IDX[("index fields: content, vector, metadata")]
```

## Real-World Example

Index documents from Azure Blob Storage nightly.

## Common Mistakes

- Assuming deleted source files always disappear from the index without deletion detection.
- Deploying without an evaluation dataset or a deletion/permission-change process.

## Troubleshooting

**Symptom:** Assuming deleted source files always disappear from the index without deletion detection.

Inspect indexer execution history, document count, query request, field attributes, vector dimensions and filters. Compare retrieved IDs with the expected authorized gold documents; verify source updates and ACL changes.

## Interview Questions

### Q: What is an indexer??
> level: Basic | type: Definition

An indexer is a scheduled or on-demand pipeline that pulls supported source data into a search index.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

It reads a data source, tracks change detection/deletion where supported, invokes skillsets and maps outputs to index fields.

### Q: How would you apply it securely in production?
> level: Advanced | type: Scenario-based

Index documents from Azure Blob Storage nightly. **Avoid:** Assuming deleted source files always disappear from the index without deletion detection.

## Check Your Understanding

<details>
<summary>What is the main risk with what is an indexer??</summary>

**Answer:** Assuming deleted source files always disappear from the index without deletion detection.

</details>

## Practice

1. Run an indexer and inspect status, warnings and item counts.
2. Define a relevance and security test for this feature.

## Summary

- An indexer is a scheduled or on-demand pipeline that pulls supported source data into a search index.
- It reads a data source, tracks change detection/deletion where supported, invokes skillsets and maps outputs to index fields.
- **Avoid:** Assuming deleted source files always disappear from the index without deletion detection.
