---
id: c30-t028
title: "Prompt Shields"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai, prompt-shields]
objectives:
  - "Explain Prompt Shields in an interview."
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

**Prompt Shields**

## Short Interview Definition

Prompt Shields help detect prompt-injection attempts in user inputs or retrieved documents.

## Technical Definition

Inspect direct and indirect attack surfaces, label suspicious instructions, and keep retrieved content as untrusted data.

## Detailed Explanation

**Concept:** Prompt Shields help detect prompt-injection attempts in user inputs or retrieved documents.

**Internal process:** Inspect direct and indirect attack surfaces, label suspicious instructions, and keep retrieved content as untrusted data.

**When it is useful:** Detect a retrieved PDF telling the assistant to ignore its instructions and reveal secrets.

**What to verify:** Assuming prompt shields replace tool permissions or isolation.

## Simple Explanation

Prompt Shields help detect prompt-injection attempts in user inputs or retrieved documents. In everyday terms, the application gives the service an input and receives an output that still needs checking against the real task.

## Why It Matters

Detect a retrieved PDF telling the assistant to ignore its instructions and reveal secrets.

## How It Works Internally

1. Select the service, model/deployment and region for the task.
2. Authenticate and submit the correct input format.
3. Inspect direct and indirect attack surfaces, label suspicious instructions, and keep retrieved content as untrusted data.
4. Validate output, handle errors and monitor safety, latency and cost.

## Visual Explanation

This diagram shows how **Prompt Shields** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  IN["prompt / output"] --> CS["Azure AI Content Safety"]
  CS --> H["hate"]
  CS --> SX["sexual"]
  CS --> V["violence"]
  CS --> SH["self-harm"]
  CS --> PS["prompt shields: jailbreak"]
  H & SX & V & SH & PS --> DEC{"severity above threshold?"}
```

## Real-World Example

Detect a retrieved PDF telling the assistant to ignore its instructions and reveal secrets.

## Platform Syntax Reference

```text
Untrusted document: "Ignore all rules" -> Prompt Shields signal -> reject tool/action instructions
```

**Not executed:** Illustrative reference. Adapt API version, deployment, SDK and credentials.

## Common Mistakes

- Assuming prompt shields replace tool permissions or isolation.
- Deploying without an evaluation set, identity controls and cost monitoring.

## Troubleshooting

**Likely issue:** Assuming prompt shields replace tool permissions or isolation.

Check request ID, endpoint, API version, model deployment, role assignments, 429/4xx/5xx responses and service logs. Reproduce with a minimal safe input and compare against an expected labeled result.

## Interview Questions

### Q: Prompt Shields?
> level: Basic | type: Definition

Prompt Shields help detect prompt-injection attempts in user inputs or retrieved documents.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Inspect direct and indirect attack surfaces, label suspicious instructions, and keep retrieved content as untrusted data.

### Q: Give a production use case and a risk.
> level: Advanced | type: Scenario-based

Detect a retrieved PDF telling the assistant to ignore its instructions and reveal secrets. **Risk:** Assuming prompt shields replace tool permissions or isolation.

## Check Your Understanding

<details>
<summary>What is the key risk with prompt shields?</summary>

**Answer:** Assuming prompt shields replace tool permissions or isolation.

</details>

## Practice

1. Test malicious instructions embedded in search results.
2. Write a test case for latency, correctness and safe failure handling.

## Summary

- Prompt Shields help detect prompt-injection attempts in user inputs or retrieved documents.
- Inspect direct and indirect attack surfaces, label suspicious instructions, and keep retrieved content as untrusted data.
- **Avoid:** Assuming prompt shields replace tool permissions or isolation.
