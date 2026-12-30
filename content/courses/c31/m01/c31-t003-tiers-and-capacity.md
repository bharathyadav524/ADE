---
id: c31-t003
title: "Tiers and capacity"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai-search, rag, tiers-and-capacity]
objectives:
  - "Explain Tiers and capacity in an interview."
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

**Tiers and capacity**

## Short Interview Definition

Azure AI Search tiers determine feature availability, storage, index limits and price; capacity is configured with replicas and partitions.

## Technical Definition

Select a tier for scale and features, then allocate search units; capacity/limits vary by tier and region.

## Detailed Explanation

**Definition:** Azure AI Search tiers determine feature availability, storage, index limits and price; capacity is configured with replicas and partitions.

**Internals:** Select a tier for scale and features, then allocate search units; capacity/limits vary by tier and region.

**Practical application:** Start a proof of concept on an appropriate tier, benchmark and scale for production.

**Key trade-off:** Assuming a free tier supports production SLA and all advanced features.

## Simple Explanation

Azure AI Search tiers determine feature availability, storage, index limits and price; capacity is configured with replicas and partitions. Think of search as finding a few trustworthy passages from many documents, while keeping their source and access rules intact.

## Why It Matters

Start a proof of concept on an appropriate tier, benchmark and scale for production. Search quality and security determine whether an enterprise RAG answer can be trusted.

## How It Works Internally

1. Define the source data, schema, user identity and expected query.
2. Select a tier for scale and features, then allocate search units; capacity/limits vary by tier and region.
3. Return ranked documents with source IDs and permitted metadata.
4. Measure recall, latency and authorization behavior before production.

## Visual Explanation

Concept map for **Tiers and capacity**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure AI Search<br/>module: Search Fundamentals"] --> T(["Tiers and capacity"])
  T --> D["What it is<br/>Select a tier for scale and<br/>features, then allocate search<br/>units, capacity/limits vary by<br/>tier and region."]
  T --> W["Why it matters<br/>Start a proof of concept on an<br/>appropriate tier, benchmark and<br/>scale for production."]
  D --> E["Real example<br/>Start a proof of concept on an<br/>appropriate tier, benchmark and<br/>scale for production."]
  D --> M["Watch out<br/>Assuming a free tier supports<br/>production SLA and all advanced<br/>features."]
```

## Real-World Example

Start a proof of concept on an appropriate tier, benchmark and scale for production.

## Common Mistakes

- Assuming a free tier supports production SLA and all advanced features.
- Deploying without an evaluation dataset or a deletion/permission-change process.

## Troubleshooting

**Symptom:** Assuming a free tier supports production SLA and all advanced features.

Inspect indexer execution history, document count, query request, field attributes, vector dimensions and filters. Compare retrieved IDs with the expected authorized gold documents; verify source updates and ACL changes.

## Interview Questions

### Q: Tiers and capacity?
> level: Basic | type: Definition

Azure AI Search tiers determine feature availability, storage, index limits and price; capacity is configured with replicas and partitions.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Select a tier for scale and features, then allocate search units; capacity/limits vary by tier and region.

### Q: How would you apply it securely in production?
> level: Advanced | type: Scenario-based

Start a proof of concept on an appropriate tier, benchmark and scale for production. **Avoid:** Assuming a free tier supports production SLA and all advanced features.

## Check Your Understanding

<details>
<summary>What is the main risk with tiers and capacity?</summary>

**Answer:** Assuming a free tier supports production SLA and all advanced features.

</details>

## Practice

1. Estimate documents, vector dimensions, QPS and monthly capacity.
2. Define a relevance and security test for this feature.

## Summary

- Azure AI Search tiers determine feature availability, storage, index limits and price; capacity is configured with replicas and partitions.
- Select a tier for scale and features, then allocate search units; capacity/limits vary by tier and region.
- **Avoid:** Assuming a free tier supports production SLA and all advanced features.
