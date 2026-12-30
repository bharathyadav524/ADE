---
id: c31-t006
title: "Fields and attributes"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai-search, rag, fields-and-attributes]
objectives:
  - "Explain Fields and attributes in an interview."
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

**Fields and attributes**

## Short Interview Definition

Field attributes control behavior: searchable, filterable, sortable, facetable and retrievable.

## Technical Definition

Searchable text is analyzed; filterable fields use exact-value structures; key identifies each document; attributes affect index size.

## Detailed Explanation

**Definition:** Field attributes control behavior: searchable, filterable, sortable, facetable and retrievable.

**Internals:** Searchable text is analyzed; filterable fields use exact-value structures; key identifies each document; attributes affect index size.

**Practical application:** Mark content searchable, tenant_id filterable, created_at sortable and category facetable.

**Key trade-off:** Making every field searchable/filterable, inflating storage and complexity.

## Simple Explanation

Field attributes control behavior: searchable, filterable, sortable, facetable and retrievable. Think of search as finding a few trustworthy passages from many documents, while keeping their source and access rules intact.

## Why It Matters

Mark content searchable, tenant_id filterable, created_at sortable and category facetable. Search quality and security determine whether an enterprise RAG answer can be trusted.

## How It Works Internally

1. Define the source data, schema, user identity and expected query.
2. Searchable text is analyzed; filterable fields use exact-value structures; key identifies each document; attributes affect index size.
3. Return ranked documents with source IDs and permitted metadata.
4. Measure recall, latency and authorization behavior before production.

## Visual Explanation

Concept map for **Fields and attributes**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure AI Search<br/>module: Indexes"] --> T(["Fields and attributes"])
  T --> D["What it is<br/>Searchable text is analyzed,<br/>filterable fields use exact-value<br/>structures, key identifies each<br/>document, attributes ..."]
  T --> W["Why it matters<br/>Mark content searchable, tenant_id<br/>filterable, created_at sortable<br/>and category facetable."]
  D --> E["Real example<br/>Mark content searchable, tenant_id<br/>filterable, created_at sortable<br/>and category facetable."]
  D --> M["Watch out<br/>Making every field<br/>searchable/filterable, inflating<br/>storage and complexity."]
```

## Real-World Example

Mark content searchable, tenant_id filterable, created_at sortable and category facetable.

## Platform Syntax Reference

```json
{"name":"content","type":"Edm.String","searchable":true,"filterable":false,"retrievable":true}
```

**Reference only:** API versions, index schema and model dimensions must match your service.

## Common Mistakes

- Making every field searchable/filterable, inflating storage and complexity.
- Deploying without an evaluation dataset or a deletion/permission-change process.

## Troubleshooting

**Symptom:** Making every field searchable/filterable, inflating storage and complexity.

Inspect indexer execution history, document count, query request, field attributes, vector dimensions and filters. Compare retrieved IDs with the expected authorized gold documents; verify source updates and ACL changes.

## Interview Questions

### Q: Fields and attributes?
> level: Basic | type: Definition

Field attributes control behavior: searchable, filterable, sortable, facetable and retrievable.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Searchable text is analyzed; filterable fields use exact-value structures; key identifies each document; attributes affect index size.

### Q: How would you apply it securely in production?
> level: Advanced | type: Scenario-based

Mark content searchable, tenant_id filterable, created_at sortable and category facetable. **Avoid:** Making every field searchable/filterable, inflating storage and complexity.

## Check Your Understanding

<details>
<summary>What is the main risk with fields and attributes?</summary>

**Answer:** Making every field searchable/filterable, inflating storage and complexity.

</details>

## Practice

1. Choose attributes for six sample fields.
2. Define a relevance and security test for this feature.

## Summary

- Field attributes control behavior: searchable, filterable, sortable, facetable and retrievable.
- Searchable text is analyzed; filterable fields use exact-value structures; key identifies each document; attributes affect index size.
- **Avoid:** Making every field searchable/filterable, inflating storage and complexity.
