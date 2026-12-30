---
id: c31-t031
title: "Evaluation and tuning"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai-search, rag, evaluation-and-tuning]
objectives:
  - "Explain Evaluation and tuning in an interview."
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

**Evaluation and tuning**

## Short Interview Definition

Retrieval evaluation measures relevance, coverage, latency and grounded answer quality using a labeled question set.

## Technical Definition

Track recall@k, precision@k, MRR/nDCG, citation accuracy, answer faithfulness and p95 latency; compare changes by dataset/version.

## Detailed Explanation

**Definition:** Retrieval evaluation measures relevance, coverage, latency and grounded answer quality using a labeled question set.

**Internals:** Track recall@k, precision@k, MRR/nDCG, citation accuracy, answer faithfulness and p95 latency; compare changes by dataset/version.

**Practical application:** Tune chunking and hybrid weights using 100 representative questions.

**Key trade-off:** Optimizing only one demo query or only answer fluency.

## Simple Explanation

Retrieval evaluation measures relevance, coverage, latency and grounded answer quality using a labeled question set. Think of search as finding a few trustworthy passages from many documents, while keeping their source and access rules intact.

## Why It Matters

Tune chunking and hybrid weights using 100 representative questions. Search quality and security determine whether an enterprise RAG answer can be trusted.

## How It Works Internally

1. Define the source data, schema, user identity and expected query.
2. Track recall@k, precision@k, MRR/nDCG, citation accuracy, answer faithfulness and p95 latency; compare changes by dataset/version.
3. Return ranked documents with source IDs and permitted metadata.
4. Measure recall, latency and authorization behavior before production.

## Visual Explanation

This diagram shows how **Evaluation and tuning** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  G["gold set: question + expected doc + answer"] --> RET["retrieval"]
  RET --> M1["recall@k, MRR"]
  RET --> GEN["generation"]
  GEN --> M2["faithfulness, answer relevance"]
  M1 & M2 --> DASH["compare versions before release"]
```

## Real-World Example

Tune chunking and hybrid weights using 100 representative questions.

## Platform Syntax Reference

```text
Metrics: recall@10, MRR, nDCG@10, citation precision, groundedness, p95 latency
```

**Reference only:** API versions, index schema and model dimensions must match your service.

## Common Mistakes

- Optimizing only one demo query or only answer fluency.
- Deploying without an evaluation dataset or a deletion/permission-change process.

## Troubleshooting

**Symptom:** Optimizing only one demo query or only answer fluency.

Inspect indexer execution history, document count, query request, field attributes, vector dimensions and filters. Compare retrieved IDs with the expected authorized gold documents; verify source updates and ACL changes.

## Interview Questions

### Q: Evaluation and tuning?
> level: Basic | type: Definition

Retrieval evaluation measures relevance, coverage, latency and grounded answer quality using a labeled question set.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Track recall@k, precision@k, MRR/nDCG, citation accuracy, answer faithfulness and p95 latency; compare changes by dataset/version.

### Q: How would you apply it securely in production?
> level: Advanced | type: Scenario-based

Tune chunking and hybrid weights using 100 representative questions. **Avoid:** Optimizing only one demo query or only answer fluency.

## Check Your Understanding

<details>
<summary>What is the main risk with evaluation and tuning?</summary>

**Answer:** Optimizing only one demo query or only answer fluency.

</details>

## Practice

1. Create a 20-question gold set with expected source document IDs.
2. Define a relevance and security test for this feature.

## Summary

- Retrieval evaluation measures relevance, coverage, latency and grounded answer quality using a labeled question set.
- Track recall@k, precision@k, MRR/nDCG, citation accuracy, answer faithfulness and p95 latency; compare changes by dataset/version.
- **Avoid:** Optimizing only one demo query or only answer fluency.
