---
id: c31-t011
title: "Data sources"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai-search, rag, data-sources]
objectives:
  - "Explain Data sources in an interview."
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

**Data sources**

## Short Interview Definition

A data source connection defines where an indexer reads content, such as Blob, ADLS Gen2, Azure SQL or Cosmos DB where supported.

## Technical Definition

Credentials or managed identity authorize access; source type controls supported change detection and indexing options.

## Detailed Explanation

**Definition:** A data source connection defines where an indexer reads content, such as Blob, ADLS Gen2, Azure SQL or Cosmos DB where supported.

**Internals:** Credentials or managed identity authorize access; source type controls supported change detection and indexing options.

**Practical application:** Connect an ADLS container containing manuals to a search indexer.

**Key trade-off:** Giving the indexer broad account keys rather than scoped identity access.

## Simple Explanation

A data source connection defines where an indexer reads content, such as Blob, ADLS Gen2, Azure SQL or Cosmos DB where supported. Think of search as finding a few trustworthy passages from many documents, while keeping their source and access rules intact.

## Why It Matters

Connect an ADLS container containing manuals to a search indexer. Search quality and security determine whether an enterprise RAG answer can be trusted.

## How It Works Internally

1. Define the source data, schema, user identity and expected query.
2. Credentials or managed identity authorize access; source type controls supported change detection and indexing options.
3. Return ranked documents with source IDs and permitted metadata.
4. Measure recall, latency and authorization behavior before production.

## Visual Explanation

Concept map for **Data sources**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure AI Search<br/>module: Data Ingestion"] --> T(["Data sources"])
  T --> D["What it is<br/>Credentials or managed identity<br/>authorize access, source type<br/>controls supported change<br/>detection and indexing options."]
  T --> W["Why it matters<br/>Connect an ADLS container<br/>containing manuals to a search<br/>indexer."]
  D --> E["Real example<br/>Connect an ADLS container<br/>containing manuals to a search<br/>indexer."]
  D --> M["Watch out<br/>Giving the indexer broad account<br/>keys rather than scoped identity<br/>access."]
```

## Real-World Example

Connect an ADLS container containing manuals to a search indexer.

## Common Mistakes

- Giving the indexer broad account keys rather than scoped identity access.
- Deploying without an evaluation dataset or a deletion/permission-change process.

## Troubleshooting

**Symptom:** Giving the indexer broad account keys rather than scoped identity access.

Inspect indexer execution history, document count, query request, field attributes, vector dimensions and filters. Compare retrieved IDs with the expected authorized gold documents; verify source updates and ACL changes.

## Interview Questions

### Q: Data sources?
> level: Basic | type: Definition

A data source connection defines where an indexer reads content, such as Blob, ADLS Gen2, Azure SQL or Cosmos DB where supported.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Credentials or managed identity authorize access; source type controls supported change detection and indexing options.

### Q: How would you apply it securely in production?
> level: Advanced | type: Scenario-based

Connect an ADLS container containing manuals to a search indexer. **Avoid:** Giving the indexer broad account keys rather than scoped identity access.

## Check Your Understanding

<details>
<summary>What is the main risk with data sources?</summary>

**Answer:** Giving the indexer broad account keys rather than scoped identity access.

</details>

## Practice

1. Test access to one container with a managed identity.
2. Define a relevance and security test for this feature.

## Summary

- A data source connection defines where an indexer reads content, such as Blob, ADLS Gen2, Azure SQL or Cosmos DB where supported.
- Credentials or managed identity authorize access; source type controls supported change detection and indexing options.
- **Avoid:** Giving the indexer broad account keys rather than scoped identity access.
