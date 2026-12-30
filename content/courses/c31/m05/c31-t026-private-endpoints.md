---
id: c31-t026
title: "Private endpoints"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai-search, rag, private-endpoints]
objectives:
  - "Explain Private endpoints in an interview."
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

**Private endpoints**

## Short Interview Definition

Private endpoints connect clients to Azure AI Search over a private IP with Private Link and DNS configuration.

## Technical Definition

Create and approve private endpoint, link private DNS zone, disable public access as appropriate; indexer outbound connections may need separate shared private links.

## Detailed Explanation

**Definition:** Private endpoints connect clients to Azure AI Search over a private IP with Private Link and DNS configuration.

**Internals:** Create and approve private endpoint, link private DNS zone, disable public access as appropriate; indexer outbound connections may need separate shared private links.

**Practical application:** A private App Service queries a Search service inaccessible from public internet.

**Key trade-off:** Configuring inbound private endpoint but ignoring indexer access to private sources.

## Simple Explanation

Private endpoints connect clients to Azure AI Search over a private IP with Private Link and DNS configuration. Think of search as finding a few trustworthy passages from many documents, while keeping their source and access rules intact.

## Why It Matters

A private App Service queries a Search service inaccessible from public internet. Search quality and security determine whether an enterprise RAG answer can be trusted.

## How It Works Internally

1. Define the source data, schema, user identity and expected query.
2. Create and approve private endpoint, link private DNS zone, disable public access as appropriate; indexer outbound connections may need separate shared private links.
3. Return ranked documents with source IDs and permitted metadata.
4. Measure recall, latency and authorization behavior before production.

## Visual Explanation

This diagram shows how **Private endpoints** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph VNET["Your VNet"]
    APP["app / Databricks"] --> PE["private endpoint 10.0.3.5"]
  end
  PE -->|"Microsoft backbone"| ST[("Storage account<br/>public access disabled")]
  DNS["private DNS zone<br/>account.blob.core.windows.net -> 10.0.3.5"] -.-> APP
```

## Real-World Example

A private App Service queries a Search service inaccessible from public internet.

## Common Mistakes

- Configuring inbound private endpoint but ignoring indexer access to private sources.
- Deploying without an evaluation dataset or a deletion/permission-change process.

## Troubleshooting

**Symptom:** Configuring inbound private endpoint but ignoring indexer access to private sources.

Inspect indexer execution history, document count, query request, field attributes, vector dimensions and filters. Compare retrieved IDs with the expected authorized gold documents; verify source updates and ACL changes.

## Interview Questions

### Q: Private endpoints?
> level: Basic | type: Definition

Private endpoints connect clients to Azure AI Search over a private IP with Private Link and DNS configuration.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Create and approve private endpoint, link private DNS zone, disable public access as appropriate; indexer outbound connections may need separate shared private links.

### Q: How would you apply it securely in production?
> level: Advanced | type: Scenario-based

A private App Service queries a Search service inaccessible from public internet. **Avoid:** Configuring inbound private endpoint but ignoring indexer access to private sources.

## Check Your Understanding

<details>
<summary>What is the main risk with private endpoints?</summary>

**Answer:** Configuring inbound private endpoint but ignoring indexer access to private sources.

</details>

## Practice

1. Verify DNS resolution and both inbound and outbound connectivity.
2. Define a relevance and security test for this feature.

## Summary

- Private endpoints connect clients to Azure AI Search over a private IP with Private Link and DNS configuration.
- Create and approve private endpoint, link private DNS zone, disable public access as appropriate; indexer outbound connections may need separate shared private links.
- **Avoid:** Configuring inbound private endpoint but ignoring indexer access to private sources.
