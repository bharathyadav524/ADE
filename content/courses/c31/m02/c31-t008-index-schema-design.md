---
id: c31-t008
title: "Index schema design"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai-search, rag, index-schema-design]
objectives:
  - "Explain Index schema design in an interview."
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

**Index schema design**

## Short Interview Definition

Index schema design balances retrieval relevance, filters, security and update behavior.

## Technical Definition

Choose chunk granularity, stable key, parent linkage, source URL/page, title, ACL groups, timestamps and vector fields; version schema changes.

## Detailed Explanation

**Definition:** Index schema design balances retrieval relevance, filters, security and update behavior.

**Internals:** Choose chunk granularity, stable key, parent linkage, source URL/page, title, ACL groups, timestamps and vector fields; version schema changes.

**Practical application:** Index policy sections with section title, page and document version.

**Key trade-off:** Losing provenance and being unable to cite or delete one source document.

## Simple Explanation

Index schema design balances retrieval relevance, filters, security and update behavior. Think of search as finding a few trustworthy passages from many documents, while keeping their source and access rules intact.

## Why It Matters

Index policy sections with section title, page and document version. Search quality and security determine whether an enterprise RAG answer can be trusted.

## How It Works Internally

1. Define the source data, schema, user identity and expected query.
2. Choose chunk granularity, stable key, parent linkage, source URL/page, title, ACL groups, timestamps and vector fields; version schema changes.
3. Return ranked documents with source IDs and permitted metadata.
4. Measure recall, latency and authorization behavior before production.

## Visual Explanation

This diagram shows how **Index schema design** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  IDX["index"] --> F1["id (key)"]
  IDX --> F2["content: searchable, analyzer en.microsoft"]
  IDX --> F3["category: filterable, facetable"]
  IDX --> F4["published: sortable"]
  IDX --> F5["contentVector: 1536 dims, HNSW"]
  SP["scoring profile: boost title, freshness"] -.-> IDX
```

## Real-World Example

Index policy sections with section title, page and document version.

## Common Mistakes

- Losing provenance and being unable to cite or delete one source document.
- Deploying without an evaluation dataset or a deletion/permission-change process.

## Troubleshooting

**Symptom:** Losing provenance and being unable to cite or delete one source document.

Inspect indexer execution history, document count, query request, field attributes, vector dimensions and filters. Compare retrieved IDs with the expected authorized gold documents; verify source updates and ACL changes.

## Interview Questions

### Q: Index schema design?
> level: Basic | type: Definition

Index schema design balances retrieval relevance, filters, security and update behavior.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Choose chunk granularity, stable key, parent linkage, source URL/page, title, ACL groups, timestamps and vector fields; version schema changes.

### Q: How would you apply it securely in production?
> level: Advanced | type: Scenario-based

Index policy sections with section title, page and document version. **Avoid:** Losing provenance and being unable to cite or delete one source document.

## Check Your Understanding

<details>
<summary>What is the main risk with index schema design?</summary>

**Answer:** Losing provenance and being unable to cite or delete one source document.

</details>

## Practice

1. Draw a JSON schema for secure document chunks.
2. Define a relevance and security test for this feature.

## Summary

- Index schema design balances retrieval relevance, filters, security and update behavior.
- Choose chunk granularity, stable key, parent linkage, source URL/page, title, ACL groups, timestamps and vector fields; version schema changes.
- **Avoid:** Losing provenance and being unable to cite or delete one source document.
