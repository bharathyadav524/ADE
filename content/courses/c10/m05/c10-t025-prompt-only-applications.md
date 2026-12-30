---
id: c10-t025
title: "Prompt-only applications"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [generative-ai, prompt-only-applications]
objectives:
  - Explain the concept accurately in an interview.
  - Identify the main components and real use case.
prerequisites: [c10-t024]
related: [c10-t026]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting detailed review.
---

## Interview Question

**Prompt-only applications**

## Short Interview Definition

A prompt-only application sends instructions and user input directly to a model without external retrieval or tool execution; it is simple but limited to supplied context and model knowledge.

## Technical Definition

A prompt-only application sends instructions and user input directly to a model without external retrieval or tool execution; it is simple but limited to supplied context and model knowledge.

## Detailed Explanation

A prompt-only application sends instructions and user input directly to a model without external retrieval or tool execution; it is simple but limited to supplied context and model knowledge.

**Practical context:** A writing assistant rewrites a user-provided paragraph.

## Simple Explanation

Think about the task in this example: A writing assistant rewrites a user-provided paragraph. The system needs clear inputs, a suitable model or component, and a way to verify its output.

## Why It Matters

A prompt-only application sends instructions and user input directly to a model without external retrieval or tool execution; it is simple but limited to supplied context and model knowledge. This distinction affects the reliability, cost, architecture or safety of a real GenAI application.

## How It Works Internally

1. **Input:** Identify the user request, data or modality in the example.
2. **Process:** Apply the model, representation or workflow described in the definition.
3. **Output:** Check whether the result meets the task requirement.
4. **Validation:** Test correctness, permissions, latency and failure cases before deployment.

## Visual Explanation

Concept map for **Prompt-only applications**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Generative AI<br/>module: GenAI Architecture Patterns"] --> T(["Prompt-only applications"])
  T --> D["What it is<br/>A prompt-only application sends<br/>instructions and user input<br/>directly to a model without<br/>external retrieval or tool ..."]
  T --> W["Why it matters<br/>A prompt-only application sends<br/>instructions and user input<br/>directly to a model without<br/>external ..."]
  D --> E["Real example<br/>A writing assistant rewrites a<br/>user-provided paragraph."]
  D --> M["Watch out<br/>Treating a fluent generated<br/>response as verified fact."]
```

## Real-World Example

A writing assistant rewrites a user-provided paragraph.

## Common Mistakes

- Treating a fluent generated response as verified fact.
- Using an LLM without validating external data or tool permissions.
- Assuming all model providers use identical APIs or safety behavior.

## Troubleshooting

If a GenAI application fails, inspect input format, model or deployment configuration, authentication, context length, response schema, tool permissions and logs. Reproduce the problem with a small known example and verify any generated claims against trusted evidence.

## Interview Questions

### Q: Prompt-only applications
> level: Basic | type: Definition

A prompt-only application sends instructions and user input directly to a model without external retrieval or tool execution; it is simple but limited to supplied context and model knowledge.

### Q: Give a real-world application.
> level: Intermediate | type: Scenario-based

A writing assistant rewrites a user-provided paragraph.

## Check Your Understanding

<details>
<summary>What is the key idea behind prompt-only applications?</summary>

**Answer:** A prompt-only application sends instructions and user input directly to a model without external retrieval or tool execution; it is simple but limited to supplied context and model knowledge.

</details>

## Practice

1. Explain the definition in two or three sentences.
2. Identify the input, component and output for the example.
3. Describe a failure case and a test that would detect it.

## Summary

- A prompt-only application sends instructions and user input directly to a model without external retrieval or tool execution; it is simple but limited to supplied context and model knowledge.
- A writing assistant rewrites a user-provided paragraph.
