---
id: c35-t034
title: "IT support AI assistant"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, it-support-ai-assistant]
objectives:
  - "Explain IT support AI assistant in a system design interview."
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

**IT support AI assistant**

## Short Interview Definition

An IT support AI assistant uses secure ticket/document retrieval and bounded actions to reduce repetitive work.

## Technical Definition

Entra auth -> ticket/KB ingestion -> ACL-indexed search -> LLM with citations -> optional approved actions -> audit.

## Detailed Explanation

**Concept:** An IT support AI assistant uses secure ticket/document retrieval and bounded actions to reduce repetitive work.

**Mechanism / architecture:** Entra auth -> ticket/KB ingestion -> ACL-indexed search -> LLM with citations -> optional approved actions -> audit.

**Use case:** Answer 'How do I request OneDrive access?' using current internal KB and ticket policy.

**Failure/trade-off:** Exposing private mailbox data or allowing account deletion without approval.

## Simple Explanation

An IT support AI assistant uses secure ticket/document retrieval and bounded actions to reduce repetitive work. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Answer 'How do I request OneDrive access?' using current internal KB and ticket policy. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Entra auth -> ticket/KB ingestion -> ACL-indexed search -> LLM with citations -> optional approved actions -> audit.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **IT support AI assistant** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Answer 'How do I request OneDrive access?' using current internal KB and ticket policy.

## Common Mistakes

- Exposing private mailbox data or allowing account deletion without approval.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Exposing private mailbox data or allowing account deletion without approval.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: IT support AI assistant?
> level: Basic | type: Definition

An IT support AI assistant uses secure ticket/document retrieval and bounded actions to reduce repetitive work.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Entra auth -> ticket/KB ingestion -> ACL-indexed search -> LLM with citations -> optional approved actions -> audit.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Answer 'How do I request OneDrive access?' using current internal KB and ticket policy. **Risk:** Exposing private mailbox data or allowing account deletion without approval.

## Check Your Understanding

<details>
<summary>What is a key design failure for it support ai assistant?</summary>

**Answer:** Exposing private mailbox data or allowing account deletion without approval.

</details>

## Practice

1. Define access tests and escalation for unsupported answers.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- An IT support AI assistant uses secure ticket/document retrieval and bounded actions to reduce repetitive work.
- Entra auth -> ticket/KB ingestion -> ACL-indexed search -> LLM with citations -> optional approved actions -> audit.
- **Avoid:** Exposing private mailbox data or allowing account deletion without approval.
