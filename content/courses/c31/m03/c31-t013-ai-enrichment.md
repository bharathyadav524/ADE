---
id: c31-t013
title: "AI enrichment"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai-search, rag, ai-enrichment]
objectives:
  - "Explain AI enrichment in an interview."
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

**AI enrichment**

## Short Interview Definition

AI enrichment extracts additional searchable information from raw content using built-in or custom skills.

## Technical Definition

Indexers invoke skills for OCR, entity extraction, language detection or custom web APIs, with billing and execution limits.

## Detailed Explanation

**Definition:** AI enrichment extracts additional searchable information from raw content using built-in or custom skills.

**Internals:** Indexers invoke skills for OCR, entity extraction, language detection or custom web APIs, with billing and execution limits.

**Practical application:** Extract text from image-based PDFs and attach detected language metadata.

**Key trade-off:** Using enrichment without evaluating extraction errors and cost.

## Simple Explanation

AI enrichment extracts additional searchable information from raw content using built-in or custom skills. Think of search as finding a few trustworthy passages from many documents, while keeping their source and access rules intact.

## Why It Matters

Extract text from image-based PDFs and attach detected language metadata. Search quality and security determine whether an enterprise RAG answer can be trusted.

## How It Works Internally

1. Define the source data, schema, user identity and expected query.
2. Indexers invoke skills for OCR, entity extraction, language detection or custom web APIs, with billing and execution limits.
3. Return ranked documents with source IDs and permitted metadata.
4. Measure recall, latency and authorization behavior before production.

## Visual Explanation

This diagram shows how **AI enrichment** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC[("Blob documents")] --> IXR["indexer (schedule)"]
  IXR --> CR["crack document"]
  CR --> SK1["OCR skill"] --> SK2["split skill (chunks)"] --> SK3["embedding skill"]
  SK3 --> IDX[("index fields: content, vector, metadata")]
```

## Real-World Example

Extract text from image-based PDFs and attach detected language metadata.

## Common Mistakes

- Using enrichment without evaluating extraction errors and cost.
- Deploying without an evaluation dataset or a deletion/permission-change process.

## Troubleshooting

**Symptom:** Using enrichment without evaluating extraction errors and cost.

Inspect indexer execution history, document count, query request, field attributes, vector dimensions and filters. Compare retrieved IDs with the expected authorized gold documents; verify source updates and ACL changes.

## Interview Questions

### Q: AI enrichment?
> level: Basic | type: Definition

AI enrichment extracts additional searchable information from raw content using built-in or custom skills.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Indexers invoke skills for OCR, entity extraction, language detection or custom web APIs, with billing and execution limits.

### Q: How would you apply it securely in production?
> level: Advanced | type: Scenario-based

Extract text from image-based PDFs and attach detected language metadata. **Avoid:** Using enrichment without evaluating extraction errors and cost.

## Check Your Understanding

<details>
<summary>What is the main risk with ai enrichment?</summary>

**Answer:** Using enrichment without evaluating extraction errors and cost.

</details>

## Practice

1. Compare enriched and original content on a sample PDF.
2. Define a relevance and security test for this feature.

## Summary

- AI enrichment extracts additional searchable information from raw content using built-in or custom skills.
- Indexers invoke skills for OCR, entity extraction, language detection or custom web APIs, with billing and execution limits.
- **Avoid:** Using enrichment without evaluating extraction errors and cost.
