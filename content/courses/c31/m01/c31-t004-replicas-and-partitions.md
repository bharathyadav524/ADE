---
id: c31-t004
title: "Replicas and partitions"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai-search, rag, replicas-and-partitions]
objectives:
  - "Explain Replicas and partitions in an interview."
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

**Replicas and partitions**

## Short Interview Definition

Replicas increase query availability and throughput; partitions increase index storage and indexing parallelism.

## Technical Definition

Search units equal replicas multiplied by partitions; scaling may have availability/region limits.

## Detailed Explanation

**Definition:** Replicas increase query availability and throughput; partitions increase index storage and indexing parallelism.

**Internals:** Search units equal replicas multiplied by partitions; scaling may have availability/region limits.

**Practical application:** Use more replicas for high QPS and partitions for a growing vector index.

**Key trade-off:** Adding partitions to fix query concurrency without measuring bottlenecks.

## Simple Explanation

Replicas increase query availability and throughput; partitions increase index storage and indexing parallelism. Think of search as finding a few trustworthy passages from many documents, while keeping their source and access rules intact.

## Why It Matters

Use more replicas for high QPS and partitions for a growing vector index. Search quality and security determine whether an enterprise RAG answer can be trusted.

## How It Works Internally

1. Define the source data, schema, user identity and expected query.
2. Search units equal replicas multiplied by partitions; scaling may have availability/region limits.
3. Return ranked documents with source IDs and permitted metadata.
4. Measure recall, latency and authorization behavior before production.

## Visual Explanation

Concept map for **Replicas and partitions**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure AI Search<br/>module: Search Fundamentals"] --> T(["Replicas and partitions"])
  T --> D["What it is<br/>Search units equal replicas<br/>multiplied by partitions, scaling<br/>may have availability/region<br/>limits."]
  T --> W["Why it matters<br/>Use more replicas for high QPS and<br/>partitions for a growing vector<br/>index."]
  D --> E["Real example<br/>Use more replicas for high QPS and<br/>partitions for a growing vector<br/>index."]
  D --> M["Watch out<br/>Adding partitions to fix query<br/>concurrency without measuring<br/>bottlenecks."]
```

## Real-World Example

Use more replicas for high QPS and partitions for a growing vector index.

## Common Mistakes

- Adding partitions to fix query concurrency without measuring bottlenecks.
- Deploying without an evaluation dataset or a deletion/permission-change process.

## Troubleshooting

**Symptom:** Adding partitions to fix query concurrency without measuring bottlenecks.

Inspect indexer execution history, document count, query request, field attributes, vector dimensions and filters. Compare retrieved IDs with the expected authorized gold documents; verify source updates and ACL changes.

## Interview Questions

### Q: Replicas and partitions?
> level: Basic | type: Definition

Replicas increase query availability and throughput; partitions increase index storage and indexing parallelism.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Search units equal replicas multiplied by partitions; scaling may have availability/region limits.

### Q: How would you apply it securely in production?
> level: Advanced | type: Scenario-based

Use more replicas for high QPS and partitions for a growing vector index. **Avoid:** Adding partitions to fix query concurrency without measuring bottlenecks.

## Check Your Understanding

<details>
<summary>What is the main risk with replicas and partitions?</summary>

**Answer:** Adding partitions to fix query concurrency without measuring bottlenecks.

</details>

## Practice

1. Benchmark latency and index size before/after scaling.
2. Define a relevance and security test for this feature.

## Summary

- Replicas increase query availability and throughput; partitions increase index storage and indexing parallelism.
- Search units equal replicas multiplied by partitions; scaling may have availability/region limits.
- **Avoid:** Adding partitions to fix query concurrency without measuring bottlenecks.
