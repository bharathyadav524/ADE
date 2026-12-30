---
id: c10-t008
title: "What are system, user and assistant roles?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [generative-ai, what-are-system-user-and-assistant-roles]
objectives:
  - Explain the concept accurately in an interview.
  - Identify the main components and real use case.
prerequisites: [c10-t007]
related: [c10-t009]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting detailed review.
---

## Interview Question

**What are system, user and assistant roles?**

## Short Interview Definition

System, user and assistant roles distinguish application instructions, user requests and model responses in a chat protocol; their exact precedence and formatting depend on the provider.

## Technical Definition

System, user and assistant roles distinguish application instructions, user requests and model responses in a chat protocol; their exact precedence and formatting depend on the provider.

## Detailed Explanation

System, user and assistant roles distinguish application instructions, user requests and model responses in a chat protocol; their exact precedence and formatting depend on the provider.

**Practical context:** A system instruction sets response style, the user asks about a ticket, and the assistant returns an answer.

## Simple Explanation

Think about the task in this example: A system instruction sets response style, the user asks about a ticket, and the assistant returns an answer. The system needs clear inputs, a suitable model or component, and a way to verify its output.

## Why It Matters

System, user and assistant roles distinguish application instructions, user requests and model responses in a chat protocol; their exact precedence and formatting depend on the provider. This distinction affects the reliability, cost, architecture or safety of a real GenAI application.

## How It Works Internally

1. **Input:** Identify the user request, data or modality in the example.
2. **Process:** Apply the model, representation or workflow described in the definition.
3. **Output:** Check whether the result meets the task requirement.
4. **Validation:** Test correctness, permissions, latency and failure cases before deployment.

## Visual Explanation

Concept map for **What are system, user and assistant roles?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Generative AI<br/>module: Text Generation"] --> T(["What are system, user and<br/>assistant roles?"])
  T --> D["What it is<br/>System, user and assistant roles<br/>distinguish application<br/>instructions, user requests and<br/>model responses in a chat ..."]
  T --> W["Why it matters<br/>System, user and assistant roles<br/>distinguish application<br/>instructions, user requests and<br/>model ..."]
  D --> E["Real example<br/>A system instruction sets response<br/>style, the user asks about a<br/>ticket, and the assistant returns<br/>an answer."]
  D --> M["Watch out<br/>Treating a fluent generated<br/>response as verified fact."]
```

## Real-World Example

A system instruction sets response style, the user asks about a ticket, and the assistant returns an answer.

## Common Mistakes

- Treating a fluent generated response as verified fact.
- Using an LLM without validating external data or tool permissions.
- Assuming all model providers use identical APIs or safety behavior.

## Troubleshooting

If a GenAI application fails, inspect input format, model or deployment configuration, authentication, context length, response schema, tool permissions and logs. Reproduce the problem with a small known example and verify any generated claims against trusted evidence.

## Interview Questions

### Q: What are system, user and assistant roles?
> level: Basic | type: Definition

System, user and assistant roles distinguish application instructions, user requests and model responses in a chat protocol; their exact precedence and formatting depend on the provider.

### Q: Give a real-world application.
> level: Intermediate | type: Scenario-based

A system instruction sets response style, the user asks about a ticket, and the assistant returns an answer.

## Check Your Understanding

<details>
<summary>What is the key idea behind what are system, user and assistant roles?</summary>

**Answer:** System, user and assistant roles distinguish application instructions, user requests and model responses in a chat protocol; their exact precedence and formatting depend on the provider.

</details>

## Practice

1. Explain the definition in two or three sentences.
2. Identify the input, component and output for the example.
3. Describe a failure case and a test that would detect it.

## Summary

- System, user and assistant roles distinguish application instructions, user requests and model responses in a chat protocol; their exact precedence and formatting depend on the provider.
- A system instruction sets response style, the user asks about a ticket, and the assistant returns an answer.
