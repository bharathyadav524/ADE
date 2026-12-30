---
id: c31-t015
title: "Push vs pull model"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai-search, rag, push-vs-pull-model]
objectives:
  - "Explain Push vs pull model in an interview."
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

**Push vs pull model**

## Short Interview Definition

Push indexing sends documents directly through APIs; pull indexing uses an indexer to read a supported data source.

## Technical Definition

Push gives custom apps full ingestion control; pull provides scheduled connectors and enrichment; both must handle updates/deletes.

## Detailed Explanation

**Definition:** Push indexing sends documents directly through APIs; pull indexing uses an indexer to read a supported data source.

**Internals:** Push gives custom apps full ingestion control; pull provides scheduled connectors and enrichment; both must handle updates/deletes.

**Practical application:** Push real-time ticket changes, pull nightly Blob manuals.

**Key trade-off:** Choosing a pull connector for a source needing unsupported transformations or instant updates.

## Simple Explanation

Push indexing sends documents directly through APIs; pull indexing uses an indexer to read a supported data source. Think of search as finding a few trustworthy passages from many documents, while keeping their source and access rules intact.

## Why It Matters

Push real-time ticket changes, pull nightly Blob manuals. Search quality and security determine whether an enterprise RAG answer can be trusted.

## How It Works Internally

1. Define the source data, schema, user identity and expected query.
2. Push gives custom apps full ingestion control; pull provides scheduled connectors and enrichment; both must handle updates/deletes.
3. Return ranked documents with source IDs and permitted metadata.
4. Measure recall, latency and authorization behavior before production.

## Visual Explanation

Concept map for **Push vs pull model**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure AI Search<br/>module: Data Ingestion"] --> T(["Push vs pull model"])
  T --> A["Push"]
  T --> B["pull model"]
  T --> D["What it is<br/>Push gives custom apps full<br/>ingestion control, pull provides<br/>scheduled connectors and<br/>enrichment, both must handle ..."]
  T --> W["Why it matters<br/>Push real-time ticket changes,<br/>pull nightly Blob manuals."]
  D --> E["Real example<br/>Push real-time ticket changes,<br/>pull nightly Blob manuals."]
  D --> M["Watch out<br/>Choosing a pull connector for a<br/>source needing unsupported<br/>transformations or instant<br/>updates."]
```

## Real-World Example

Push real-time ticket changes, pull nightly Blob manuals.

## Common Mistakes

- Choosing a pull connector for a source needing unsupported transformations or instant updates.
- Deploying without an evaluation dataset or a deletion/permission-change process.

## Troubleshooting

**Symptom:** Choosing a pull connector for a source needing unsupported transformations or instant updates.

Inspect indexer execution history, document count, query request, field attributes, vector dimensions and filters. Compare retrieved IDs with the expected authorized gold documents; verify source updates and ACL changes.

## Interview Questions

### Q: Push vs pull model?
> level: Basic | type: Definition

Push indexing sends documents directly through APIs; pull indexing uses an indexer to read a supported data source.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Push gives custom apps full ingestion control; pull provides scheduled connectors and enrichment; both must handle updates/deletes.

### Q: How would you apply it securely in production?
> level: Advanced | type: Scenario-based

Push real-time ticket changes, pull nightly Blob manuals. **Avoid:** Choosing a pull connector for a source needing unsupported transformations or instant updates.

## Check Your Understanding

<details>
<summary>What is the main risk with push vs pull model?</summary>

**Answer:** Choosing a pull connector for a source needing unsupported transformations or instant updates.

</details>

## Practice

1. Choose push or pull for three source types.
2. Define a relevance and security test for this feature.

## Summary

- Push indexing sends documents directly through APIs; pull indexing uses an indexer to read a supported data source.
- Push gives custom apps full ingestion control; pull provides scheduled connectors and enrichment; both must handle updates/deletes.
- **Avoid:** Choosing a pull connector for a source needing unsupported transformations or instant updates.
