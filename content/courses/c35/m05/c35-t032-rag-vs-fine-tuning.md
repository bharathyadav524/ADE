---
id: c35-t032
title: "RAG vs fine-tuning"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, rag-vs-fine-tuning]
objectives:
  - "Explain RAG vs fine-tuning in a system design interview."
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

**RAG vs fine-tuning**

## Short Interview Definition

RAG injects external evidence at inference time; fine-tuning changes model behavior through training examples.

## Technical Definition

RAG fits changing knowledge/citations/access control; fine-tuning fits style/task patterns; they can be combined.

## Detailed Explanation

**Concept:** RAG injects external evidence at inference time; fine-tuning changes model behavior through training examples.

**Mechanism / architecture:** RAG fits changing knowledge/citations/access control; fine-tuning fits style/task patterns; they can be combined.

**Use case:** Use RAG for live HR policies and fine-tune for a specialized output format if needed.

**Failure/trade-off:** Fine-tuning to memorize private facts that change weekly.

## Simple Explanation

RAG injects external evidence at inference time; fine-tuning changes model behavior through training examples. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Use RAG for live HR policies and fine-tune for a specialized output format if needed. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. RAG fits changing knowledge/citations/access control; fine-tuning fits style/task patterns; they can be combined.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **RAG vs fine-tuning** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  N{"need?"} -->|"fresh / private facts + citations"| RAG["RAG"]
  N -->|"style, format, task behavior"| FT["fine-tuning"]
  N -->|"both"| BOTH["fine-tuned model + RAG"]
```

## Real-World Example

Use RAG for live HR policies and fine-tune for a specialized output format if needed.

## Common Mistakes

- Fine-tuning to memorize private facts that change weekly.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Fine-tuning to memorize private facts that change weekly.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: RAG vs fine-tuning?
> level: Basic | type: Definition

RAG injects external evidence at inference time; fine-tuning changes model behavior through training examples.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

RAG fits changing knowledge/citations/access control; fine-tuning fits style/task patterns; they can be combined.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Use RAG for live HR policies and fine-tune for a specialized output format if needed. **Risk:** Fine-tuning to memorize private facts that change weekly.

## Check Your Understanding

<details>
<summary>What is a key design failure for rag vs fine-tuning?</summary>

**Answer:** Fine-tuning to memorize private facts that change weekly.

</details>

## Practice

1. Choose method for three AI use cases and explain evaluation.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- RAG injects external evidence at inference time; fine-tuning changes model behavior through training examples.
- RAG fits changing knowledge/citations/access control; fine-tuning fits style/task patterns; they can be combined.
- **Avoid:** Fine-tuning to memorize private facts that change weekly.
