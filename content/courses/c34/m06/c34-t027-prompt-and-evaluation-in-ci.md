---
id: c34-t027
title: "Prompt and evaluation in CI"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, prompt-and-evaluation-in-ci]
objectives:
  - "Explain Prompt and evaluation in CI in an interview."
  - "Build a reliable deployment workflow for AI and data."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 34 review draft.
---
## Interview Question

**Prompt and evaluation in CI**

## Short Interview Definition

Prompt and RAG evaluation in CI runs a fixed question set against prompt/retrieval changes and blocks regressions.

## Technical Definition

Version prompts, model/deployment, retrieval index and gold answers; score groundedness, citation accuracy, safety and latency.

## Detailed Explanation

**Meaning:** Prompt and RAG evaluation in CI runs a fixed question set against prompt/retrieval changes and blocks regressions.

**Execution details:** Version prompts, model/deployment, retrieval index and gold answers; score groundedness, citation accuracy, safety and latency.

**Production example:** Reject a prompt change that reduces citation accuracy on 100 support questions.

**Risk:** Approving prompt changes based on one convincing demo.

## Simple Explanation

Prompt and RAG evaluation in CI runs a fixed question set against prompt/retrieval changes and blocks regressions. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Reject a prompt change that reduces citation accuracy on 100 support questions. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Version prompts, model/deployment, retrieval index and gold answers; score groundedness, citation accuracy, safety and latency.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

Concept map for **Prompt and evaluation in CI**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["DevOps & CI/CD for AI/Data<br/>module: CI/CD for AI"] --> T(["Prompt and evaluation in CI"])
  T --> D["What it is<br/>Version prompts, model/deployment,<br/>retrieval index and gold answers,<br/>score groundedness, citation<br/>accuracy, safety and ..."]
  T --> W["Why it matters<br/>Reject a prompt change that<br/>reduces citation accuracy on 100<br/>support questions."]
  D --> E["Real example<br/>Reject a prompt change that<br/>reduces citation accuracy on 100<br/>support questions."]
  D --> M["Watch out<br/>Approving prompt changes based on<br/>one convincing demo."]
```

## Real-World Example

Reject a prompt change that reduces citation accuracy on 100 support questions.

## Platform Syntax Reference

```text
CI gate: groundedness >= baseline; citation accuracy >= 0.95; p95 latency < 5s (illustrative thresholds)
```

**Reference only:** Adapt workflow permissions, versions, secrets and environment names.

## Common Mistakes

- Approving prompt changes based on one convincing demo.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Approving prompt changes based on one convincing demo.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Prompt and evaluation in CI?
> level: Basic | type: Definition

Prompt and RAG evaluation in CI runs a fixed question set against prompt/retrieval changes and blocks regressions.

### Q: How does it work?
> level: Intermediate | type: Definition

Version prompts, model/deployment, retrieval index and gold answers; score groundedness, citation accuracy, safety and latency.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Reject a prompt change that reduces citation accuracy on 100 support questions. **Risk:** Approving prompt changes based on one convincing demo.

## Check Your Understanding

<details>
<summary>What is a key risk for prompt and evaluation in ci?</summary>

**Answer:** Approving prompt changes based on one convincing demo.

</details>

## Practice

1. Build a 20-question evaluation set and thresholds.
2. Define a test, approval and rollback for this change.

## Summary

- Prompt and RAG evaluation in CI runs a fixed question set against prompt/retrieval changes and blocks regressions.
- Version prompts, model/deployment, retrieval index and gold answers; score groundedness, citation accuracy, safety and latency.
- **Avoid:** Approving prompt changes based on one convincing demo.
