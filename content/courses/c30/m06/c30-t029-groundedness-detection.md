---
id: c30-t029
title: "Groundedness detection"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai, groundedness-detection]
objectives:
  - "Explain Groundedness detection in an interview."
  - "Use the Azure AI capability safely in an application."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 30 review draft.
---
## Interview Question

**Groundedness detection**

## Short Interview Definition

Groundedness detection evaluates whether generated claims are supported by provided reference material.

## Technical Definition

Compare response statements to retrieved evidence, flag unsupported content and optionally route to regeneration or review.

## Detailed Explanation

**Concept:** Groundedness detection evaluates whether generated claims are supported by provided reference material.

**Internal process:** Compare response statements to retrieved evidence, flag unsupported content and optionally route to regeneration or review.

**When it is useful:** Reject an AI answer that invents a policy deadline absent from the cited document.

**What to verify:** Confusing fluent language with evidence-backed accuracy.

## Simple Explanation

Groundedness detection evaluates whether generated claims are supported by provided reference material. In everyday terms, the application gives the service an input and receives an output that still needs checking against the real task.

## Why It Matters

Reject an AI answer that invents a policy deadline absent from the cited document.

## How It Works Internally

1. Select the service, model/deployment and region for the task.
2. Authenticate and submit the correct input format.
3. Compare response statements to retrieved evidence, flag unsupported content and optionally route to regeneration or review.
4. Validate output, handle errors and monitor safety, latency and cost.

## Visual Explanation

This diagram shows how **Groundedness detection** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  CH["retrieved chunks with IDs"] --> LLM["LLM: answer only from chunks"]
  LLM --> A["answer sentence + [doc 3, p.4]"]
  A --> CHK{"claim supported by cited chunk?"}
  CHK -->|"yes"| OK["return"]
  CHK -->|"no"| NA["'I could not find this in the documents'"]
```

## Real-World Example

Reject an AI answer that invents a policy deadline absent from the cited document.

## Common Mistakes

- Confusing fluent language with evidence-backed accuracy.
- Deploying without an evaluation set, identity controls and cost monitoring.

## Troubleshooting

**Likely issue:** Confusing fluent language with evidence-backed accuracy.

Check request ID, endpoint, API version, model deployment, role assignments, 429/4xx/5xx responses and service logs. Reproduce with a minimal safe input and compare against an expected labeled result.

## Interview Questions

### Q: Groundedness detection?
> level: Basic | type: Definition

Groundedness detection evaluates whether generated claims are supported by provided reference material.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Compare response statements to retrieved evidence, flag unsupported content and optionally route to regeneration or review.

### Q: Give a production use case and a risk.
> level: Advanced | type: Scenario-based

Reject an AI answer that invents a policy deadline absent from the cited document. **Risk:** Confusing fluent language with evidence-backed accuracy.

## Check Your Understanding

<details>
<summary>What is the key risk with groundedness detection?</summary>

**Answer:** Confusing fluent language with evidence-backed accuracy.

</details>

## Practice

1. Create supported/unsupported answer pairs and evaluate false positives.
2. Write a test case for latency, correctness and safe failure handling.

## Summary

- Groundedness detection evaluates whether generated claims are supported by provided reference material.
- Compare response statements to retrieved evidence, flag unsupported content and optionally route to regeneration or review.
- **Avoid:** Confusing fluent language with evidence-backed accuracy.
