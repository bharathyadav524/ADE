---
id: c31-t024
title: "Keys vs Entra ID"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai-search, rag, keys-vs-entra-id]
objectives:
  - "Explain Keys vs Entra ID in an interview."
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

**Keys vs Entra ID**

## Short Interview Definition

API keys are shared secrets; Microsoft Entra ID uses token-based identities and role assignments for search access.

## Technical Definition

Admin keys can manage indexes; query keys read; Entra RBAC supports data-plane roles such as Search Index Data Reader/Contributor.

## Detailed Explanation

**Definition:** API keys are shared secrets; Microsoft Entra ID uses token-based identities and role assignments for search access.

**Internals:** Admin keys can manage indexes; query keys read; Entra RBAC supports data-plane roles such as Search Index Data Reader/Contributor.

**Practical application:** Give a web API read-only search access via managed identity.

**Key trade-off:** Shipping admin keys to a browser or committing keys to Git.

## Simple Explanation

API keys are shared secrets; Microsoft Entra ID uses token-based identities and role assignments for search access. Think of search as finding a few trustworthy passages from many documents, while keeping their source and access rules intact.

## Why It Matters

Give a web API read-only search access via managed identity. Search quality and security determine whether an enterprise RAG answer can be trusted.

## How It Works Internally

1. Define the source data, schema, user identity and expected query.
2. Admin keys can manage indexes; query keys read; Entra RBAC supports data-plane roles such as Search Index Data Reader/Contributor.
3. Return ranked documents with source IDs and permitted metadata.
4. Measure recall, latency and authorization behavior before production.

## Visual Explanation

Concept map for **Keys vs Entra ID**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure AI Search<br/>module: Security"] --> T(["Keys vs Entra ID"])
  T --> A["Keys"]
  T --> B["Entra ID"]
  T --> D["What it is<br/>Admin keys can manage indexes,<br/>query keys read, Entra RBAC<br/>supports data-plane roles such as<br/>Search Index Data ..."]
  T --> W["Why it matters<br/>Give a web API read-only search<br/>access via managed identity."]
  D --> E["Real example<br/>Give a web API read-only search<br/>access via managed identity."]
  D --> M["Watch out<br/>Shipping admin keys to a browser<br/>or committing keys to Git."]
```

## Real-World Example

Give a web API read-only search access via managed identity.

## Common Mistakes

- Shipping admin keys to a browser or committing keys to Git.
- Deploying without an evaluation dataset or a deletion/permission-change process.

## Troubleshooting

**Symptom:** Shipping admin keys to a browser or committing keys to Git.

Inspect indexer execution history, document count, query request, field attributes, vector dimensions and filters. Compare retrieved IDs with the expected authorized gold documents; verify source updates and ACL changes.

## Interview Questions

### Q: Keys vs Entra ID?
> level: Basic | type: Definition

API keys are shared secrets; Microsoft Entra ID uses token-based identities and role assignments for search access.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Admin keys can manage indexes; query keys read; Entra RBAC supports data-plane roles such as Search Index Data Reader/Contributor.

### Q: How would you apply it securely in production?
> level: Advanced | type: Scenario-based

Give a web API read-only search access via managed identity. **Avoid:** Shipping admin keys to a browser or committing keys to Git.

## Check Your Understanding

<details>
<summary>What is the main risk with keys vs entra id?</summary>

**Answer:** Shipping admin keys to a browser or committing keys to Git.

</details>

## Practice

1. Define separate indexing and query identities.
2. Define a relevance and security test for this feature.

## Summary

- API keys are shared secrets; Microsoft Entra ID uses token-based identities and role assignments for search access.
- Admin keys can manage indexes; query keys read; Entra RBAC supports data-plane roles such as Search Index Data Reader/Contributor.
- **Avoid:** Shipping admin keys to a browser or committing keys to Git.
