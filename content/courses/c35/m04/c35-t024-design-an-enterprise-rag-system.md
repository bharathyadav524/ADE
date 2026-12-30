---
id: c35-t024
title: "Design an enterprise RAG system"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, design-an-enterprise-rag-system]
objectives:
  - "Explain Design an enterprise RAG system in a system design interview."
  - "Evaluate scale, reliability, security and cost trade-offs."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 35 review draft.
---
## Interview Question

**Design an enterprise RAG system**

## Short Interview Definition

Enterprise RAG retrieves authorized evidence and generates answers with verifiable citations.

## Technical Definition

Ingest -> parse -> chunk -> embed/index; query -> ACL filter -> hybrid retrieval -> rerank -> context -> LLM -> citation/groundedness checks.

## Detailed Explanation

**Concept:** Enterprise RAG retrieves authorized evidence and generates answers with verifiable citations.

**Mechanism / architecture:** Ingest -> parse -> chunk -> embed/index; query -> ACL filter -> hybrid retrieval -> rerank -> context -> LLM -> citation/groundedness checks.

**Use case:** Answer policy questions from SharePoint while respecting document permissions.

**Failure/trade-off:** Security trimming after retrieval or stale ACLs exposing private content.

## Simple Explanation

Enterprise RAG retrieves authorized evidence and generates answers with verifiable citations. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Answer policy questions from SharePoint while respecting document permissions. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Ingest -> parse -> chunk -> embed/index; query -> ACL filter -> hybrid retrieval -> rerank -> context -> LLM -> citation/groundedness checks.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Design an enterprise RAG system** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  U["user (Entra ID)"] --> GW["API gateway + rate limit"]
  GW --> ORC["orchestrator API"]
  ORC --> SR["Azure AI Search<br/>hybrid + ACL filter"]
  ORC --> LLM["Azure OpenAI"]
  ORC --> MEM[("conversation store")]
  ORC --> OBS["tracing, tokens, cost, eval"]
  SR --> IDX[("index from SharePoint / docs")]
```

## Real-World Example

Answer policy questions from SharePoint while respecting document permissions.

## Worked Example / Reference

```text
Ingestion: SharePoint -> ACL + chunks -> embeddings/index; Query: user -> ACL filter -> hybrid -> rerank -> cited LLM
```

Illustrative assumptions; verify with workload measurements.

## Common Mistakes

- Security trimming after retrieval or stale ACLs exposing private content.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Security trimming after retrieval or stale ACLs exposing private content.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Design an enterprise RAG system?
> level: Basic | type: Definition

Enterprise RAG retrieves authorized evidence and generates answers with verifiable citations.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Ingest -> parse -> chunk -> embed/index; query -> ACL filter -> hybrid retrieval -> rerank -> context -> LLM -> citation/groundedness checks.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Answer policy questions from SharePoint while respecting document permissions. **Risk:** Security trimming after retrieval or stale ACLs exposing private content.

## Check Your Understanding

<details>
<summary>What is a key design failure for design an enterprise rag system?</summary>

**Answer:** Security trimming after retrieval or stale ACLs exposing private content.

</details>

## Practice

1. Design ingestion deletion/ACL sync and evaluation set.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- Enterprise RAG retrieves authorized evidence and generates answers with verifiable citations.
- Ingest -> parse -> chunk -> embed/index; query -> ACL filter -> hybrid retrieval -> rerank -> context -> LLM -> citation/groundedness checks.
- **Avoid:** Security trimming after retrieval or stale ACLs exposing private content.
