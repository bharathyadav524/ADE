---
id: c31-t025
title: "Security trimming with filters"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai-search, rag, security-trimming-with-filters]
objectives:
  - "Explain Security trimming with filters in an interview."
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

**Security trimming with filters**

## Short Interview Definition

Security trimming filters search results by the caller's authorized tenant, group or document ACL before content is returned.

## Technical Definition

Index allowed group IDs/tenant IDs and construct a server-side filter from verified identity claims; do not trust client-supplied group lists.

## Detailed Explanation

**Definition:** Security trimming filters search results by the caller's authorized tenant, group or document ACL before content is returned.

**Internals:** Index allowed group IDs/tenant IDs and construct a server-side filter from verified identity claims; do not trust client-supplied group lists.

**Practical application:** An employee sees only documents permitted by their Entra group membership.

**Key trade-off:** Filtering only after top-k retrieval or allowing users to edit ACL filters.

## Simple Explanation

Security trimming filters search results by the caller's authorized tenant, group or document ACL before content is returned. Think of search as finding a few trustworthy passages from many documents, while keeping their source and access rules intact.

## Why It Matters

An employee sees only documents permitted by their Entra group membership. Search quality and security determine whether an enterprise RAG answer can be trusted.

## How It Works Internally

1. Define the source data, schema, user identity and expected query.
2. Index allowed group IDs/tenant IDs and construct a server-side filter from verified identity claims; do not trust client-supplied group lists.
3. Return ranked documents with source IDs and permitted metadata.
4. Measure recall, latency and authorization behavior before production.

## Visual Explanation

This diagram shows how **Security trimming with filters** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  U["user + groups (Entra ID)"] --> F["filter: allowed_groups contains user group"]
  Q["query"] --> F
  F --> IDX[("index")]
  IDX --> R["only authorized chunks"]
  R --> LLM["LLM answer"]
```

## Real-World Example

An employee sees only documents permitted by their Entra group membership.

## Platform Syntax Reference

```text
Server-side filter: tenant_id eq authenticated_tenant and allowed_groups/any(g: search.in(g, verified_group_ids))
```

**Reference only:** API versions, index schema and model dimensions must match your service.

## Common Mistakes

- Filtering only after top-k retrieval or allowing users to edit ACL filters.
- Deploying without an evaluation dataset or a deletion/permission-change process.

## Troubleshooting

**Symptom:** Filtering only after top-k retrieval or allowing users to edit ACL filters.

Inspect indexer execution history, document count, query request, field attributes, vector dimensions and filters. Compare retrieved IDs with the expected authorized gold documents; verify source updates and ACL changes.

## Interview Questions

### Q: Security trimming with filters?
> level: Basic | type: Definition

Security trimming filters search results by the caller's authorized tenant, group or document ACL before content is returned.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Index allowed group IDs/tenant IDs and construct a server-side filter from verified identity claims; do not trust client-supplied group lists.

### Q: How would you apply it securely in production?
> level: Advanced | type: Scenario-based

An employee sees only documents permitted by their Entra group membership. **Avoid:** Filtering only after top-k retrieval or allowing users to edit ACL filters.

## Check Your Understanding

<details>
<summary>What is the main risk with security trimming with filters?</summary>

**Answer:** Filtering only after top-k retrieval or allowing users to edit ACL filters.

</details>

## Practice

1. Test two users with different groups and ensure no cross-tenant results.
2. Define a relevance and security test for this feature.

## Summary

- Security trimming filters search results by the caller's authorized tenant, group or document ACL before content is returned.
- Index allowed group IDs/tenant IDs and construct a server-side filter from verified identity claims; do not trust client-supplied group lists.
- **Avoid:** Filtering only after top-k retrieval or allowing users to edit ACL filters.
