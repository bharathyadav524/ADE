---
id: c31-t018
title: "Filters and facets"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai-search, rag, filters-and-facets]
objectives:
  - "Explain Filters and facets in an interview."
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

**Filters and facets**

## Short Interview Definition

Filters restrict which documents qualify; facets return counts for navigation categories.

## Technical Definition

OData filters operate on filterable fields before/alongside retrieval; facets aggregate values for UI filters.

## Detailed Explanation

**Definition:** Filters restrict which documents qualify; facets return counts for navigation categories.

**Internals:** OData filters operate on filterable fields before/alongside retrieval; facets aggregate values for UI filters.

**Practical application:** Filter tenant_id and category, then show facet counts by product.

**Key trade-off:** Applying security filters after retrieving top-k, risking leaks or poor recall.

## Simple Explanation

Filters restrict which documents qualify; facets return counts for navigation categories. Think of search as finding a few trustworthy passages from many documents, while keeping their source and access rules intact.

## Why It Matters

Filter tenant_id and category, then show facet counts by product. Search quality and security determine whether an enterprise RAG answer can be trusted.

## How It Works Internally

1. Define the source data, schema, user identity and expected query.
2. OData filters operate on filterable fields before/alongside retrieval; facets aggregate values for UI filters.
3. Return ranked documents with source IDs and permitted metadata.
4. Measure recall, latency and authorization behavior before production.

## Visual Explanation

This diagram shows how **Filters and facets** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Filter tenant_id and category, then show facet counts by product.

## Platform Syntax Reference

```text
filter: tenant_id eq 'tenantA' and category eq 'policy'; facets: category,count:10
```

**Reference only:** API versions, index schema and model dimensions must match your service.

## Common Mistakes

- Applying security filters after retrieving top-k, risking leaks or poor recall.
- Deploying without an evaluation dataset or a deletion/permission-change process.

## Troubleshooting

**Symptom:** Applying security filters after retrieving top-k, risking leaks or poor recall.

Inspect indexer execution history, document count, query request, field attributes, vector dimensions and filters. Compare retrieved IDs with the expected authorized gold documents; verify source updates and ACL changes.

## Interview Questions

### Q: Filters and facets?
> level: Basic | type: Definition

Filters restrict which documents qualify; facets return counts for navigation categories.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

OData filters operate on filterable fields before/alongside retrieval; facets aggregate values for UI filters.

### Q: How would you apply it securely in production?
> level: Advanced | type: Scenario-based

Filter tenant_id and category, then show facet counts by product. **Avoid:** Applying security filters after retrieving top-k, risking leaks or poor recall.

## Check Your Understanding

<details>
<summary>What is the main risk with filters and facets?</summary>

**Answer:** Applying security filters after retrieving top-k, risking leaks or poor recall.

</details>

## Practice

1. Write a tenant filter and category facet request.
2. Define a relevance and security test for this feature.

## Summary

- Filters restrict which documents qualify; facets return counts for navigation categories.
- OData filters operate on filterable fields before/alongside retrieval; facets aggregate values for UI filters.
- **Avoid:** Applying security filters after retrieving top-k, risking leaks or poor recall.
