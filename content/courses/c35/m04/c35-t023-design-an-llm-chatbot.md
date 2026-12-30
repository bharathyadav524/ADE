---
id: c35-t023
title: "Design an LLM chatbot"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, design-an-llm-chatbot]
objectives:
  - "Explain Design an LLM chatbot in a system design interview."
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

**Design an LLM chatbot**

## Short Interview Definition

An LLM chatbot combines an API, conversation state, prompt management, model gateway, safety and observability.

## Technical Definition

Authenticate user, load limited conversation history, assemble prompt, call model, validate output, stream response and log metrics.

## Detailed Explanation

**Concept:** An LLM chatbot combines an API, conversation state, prompt management, model gateway, safety and observability.

**Mechanism / architecture:** Authenticate user, load limited conversation history, assemble prompt, call model, validate output, stream response and log metrics.

**Use case:** Internal assistant handles 100 concurrent conversations with p95 <5s.

**Failure/trade-off:** Unbounded history increasing tokens and latency or exposing secrets.

## Simple Explanation

An LLM chatbot combines an API, conversation state, prompt management, model gateway, safety and observability. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Internal assistant handles 100 concurrent conversations with p95 <5s. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Authenticate user, load limited conversation history, assemble prompt, call model, validate output, stream response and log metrics.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Design an LLM chatbot** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Internal assistant handles 100 concurrent conversations with p95 <5s.

## Common Mistakes

- Unbounded history increasing tokens and latency or exposing secrets.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Unbounded history increasing tokens and latency or exposing secrets.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Design an LLM chatbot?
> level: Basic | type: Definition

An LLM chatbot combines an API, conversation state, prompt management, model gateway, safety and observability.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Authenticate user, load limited conversation history, assemble prompt, call model, validate output, stream response and log metrics.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Internal assistant handles 100 concurrent conversations with p95 <5s. **Risk:** Unbounded history increasing tokens and latency or exposing secrets.

## Check Your Understanding

<details>
<summary>What is a key design failure for design an llm chatbot?</summary>

**Answer:** Unbounded history increasing tokens and latency or exposing secrets.

</details>

## Practice

1. Define session storage, token budget and fallback behavior.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- An LLM chatbot combines an API, conversation state, prompt management, model gateway, safety and observability.
- Authenticate user, load limited conversation history, assemble prompt, call model, validate output, stream response and log metrics.
- **Avoid:** Unbounded history increasing tokens and latency or exposing secrets.
