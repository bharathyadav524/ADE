---
id: c31-t027
title: "Document-level permissions"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai-search, rag, document-level-permissions]
objectives:
  - "Explain Document-level permissions in an interview."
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

**Document-level permissions**

## Short Interview Definition

Document-level permissions enforce per-document access controls where supported, often with indexed ACL metadata or native permission features.

## Technical Definition

Security principals and permission metadata must be synchronized with source; the query path must enforce them for every retrieval and citation.

## Detailed Explanation

**Definition:** Document-level permissions enforce per-document access controls where supported, often with indexed ACL metadata or native permission features.

**Internals:** Security principals and permission metadata must be synchronized with source; the query path must enforce them for every retrieval and citation.

**Practical application:** Index SharePoint files while respecting user-specific document permissions.

**Key trade-off:** Stale group membership or deleted ACLs exposing revoked documents.

## Simple Explanation

Document-level permissions enforce per-document access controls where supported, often with indexed ACL metadata or native permission features. Think of search as finding a few trustworthy passages from many documents, while keeping their source and access rules intact.

## Why It Matters

Index SharePoint files while respecting user-specific document permissions. Search quality and security determine whether an enterprise RAG answer can be trusted.

## How It Works Internally

1. Define the source data, schema, user identity and expected query.
2. Security principals and permission metadata must be synchronized with source; the query path must enforce them for every retrieval and citation.
3. Return ranked documents with source IDs and permitted metadata.
4. Measure recall, latency and authorization behavior before production.

## Visual Explanation

This diagram shows how **Document-level permissions** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  U["user + groups (Entra ID)"] --> F["filter: allowed_groups contains user group"]
  Q["query"] --> F
  F --> IDX[("index")]
  IDX --> R["only authorized chunks"]
  R --> LLM["LLM answer"]
```

## Real-World Example

Index SharePoint files while respecting user-specific document permissions.

## Common Mistakes

- Stale group membership or deleted ACLs exposing revoked documents.
- Deploying without an evaluation dataset or a deletion/permission-change process.

## Troubleshooting

**Symptom:** Stale group membership or deleted ACLs exposing revoked documents.

Inspect indexer execution history, document count, query request, field attributes, vector dimensions and filters. Compare retrieved IDs with the expected authorized gold documents; verify source updates and ACL changes.

## Interview Questions

### Q: Document-level permissions?
> level: Basic | type: Definition

Document-level permissions enforce per-document access controls where supported, often with indexed ACL metadata or native permission features.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Security principals and permission metadata must be synchronized with source; the query path must enforce them for every retrieval and citation.

### Q: How would you apply it securely in production?
> level: Advanced | type: Scenario-based

Index SharePoint files while respecting user-specific document permissions. **Avoid:** Stale group membership or deleted ACLs exposing revoked documents.

## Check Your Understanding

<details>
<summary>What is the main risk with document-level permissions?</summary>

**Answer:** Stale group membership or deleted ACLs exposing revoked documents.

</details>

## Practice

1. Test revocation propagation and permissions on a copied file.
2. Define a relevance and security test for this feature.

## Summary

- Document-level permissions enforce per-document access controls where supported, often with indexed ACL metadata or native permission features.
- Security principals and permission metadata must be synchronized with source; the query path must enforce them for every retrieval and citation.
- **Avoid:** Stale group membership or deleted ACLs exposing revoked documents.
