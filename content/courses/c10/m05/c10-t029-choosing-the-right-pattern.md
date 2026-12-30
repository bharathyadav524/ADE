---
id: c10-t029
title: "Choosing the right pattern"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [generative-ai, choosing-the-right-pattern]
objectives:
  - Explain the concept accurately in an interview.
  - Identify the main components and real use case.
prerequisites: [c10-t028]
related: [c10-t030]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting detailed review.
---

## Interview Question

**Choosing the right pattern**

## Short Interview Definition

Choose between prompting, RAG, tool-using agents and fine-tuning according to the need for current knowledge, external actions, behavioral adaptation, cost and operational risk.

## Technical Definition

Choose between prompting, RAG, tool-using agents and fine-tuning according to the need for current knowledge, external actions, behavioral adaptation, cost and operational risk.

## Detailed Explanation

Choose between prompting, RAG, tool-using agents and fine-tuning according to the need for current knowledge, external actions, behavioral adaptation, cost and operational risk.

**Practical context:** Use RAG for current policy documents, tools for live ticket status and fine-tuning for repeated task-specific output behavior.

## Simple Explanation

Think about the task in this example: Use RAG for current policy documents, tools for live ticket status and fine-tuning for repeated task-specific output behavior. The system needs clear inputs, a suitable model or component, and a way to verify its output.

## Why It Matters

Choose between prompting, RAG, tool-using agents and fine-tuning according to the need for current knowledge, external actions, behavioral adaptation, cost and operational risk. This distinction affects the reliability, cost, architecture or safety of a real GenAI application.

## How It Works Internally

1. **Input:** Identify the user request, data or modality in the example.
2. **Process:** Apply the model, representation or workflow described in the definition.
3. **Output:** Check whether the result meets the task requirement.
4. **Validation:** Test correctness, permissions, latency and failure cases before deployment.

## Visual Explanation

Concept map for **Choosing the right pattern**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Generative AI<br/>module: GenAI Architecture Patterns"] --> T(["Choosing the right pattern"])
  T --> D["What it is<br/>Choose between prompting, RAG,<br/>tool-using agents and fine-tuning<br/>according to the need for current<br/>knowledge, external ..."]
  T --> W["Why it matters<br/>Choose between prompting, RAG,<br/>tool-using agents and fine-tuning<br/>according to the need for current<br/>..."]
  D --> E["Real example<br/>Use RAG for current policy<br/>documents, tools for live ticket<br/>status and fine-tuning for<br/>repeated task-specific ..."]
  D --> M["Watch out<br/>Treating a fluent generated<br/>response as verified fact."]
```

## Real-World Example

Use RAG for current policy documents, tools for live ticket status and fine-tuning for repeated task-specific output behavior.

## Practical Implementation

```python
needs_current_data=True
print("RAG" if needs_current_data else "Prompt only")
```

## Expected Output

```text
RAG
```

Verified by executing the Python example. This is a local illustration, not a live model API call.

## Common Mistakes

- Treating a fluent generated response as verified fact.
- Using an LLM without validating external data or tool permissions.
- Assuming all model providers use identical APIs or safety behavior.

## Troubleshooting

If a GenAI application fails, inspect input format, model or deployment configuration, authentication, context length, response schema, tool permissions and logs. Reproduce the problem with a small known example and verify any generated claims against trusted evidence.

## Interview Questions

### Q: Choosing the right pattern
> level: Basic | type: Definition

Choose between prompting, RAG, tool-using agents and fine-tuning according to the need for current knowledge, external actions, behavioral adaptation, cost and operational risk.

### Q: Give a real-world application.
> level: Intermediate | type: Scenario-based

Use RAG for current policy documents, tools for live ticket status and fine-tuning for repeated task-specific output behavior.

## Check Your Understanding

<details>
<summary>What is the key idea behind choosing the right pattern?</summary>

**Answer:** Choose between prompting, RAG, tool-using agents and fine-tuning according to the need for current knowledge, external actions, behavioral adaptation, cost and operational risk.

</details>

## Practice

1. Explain the definition in two or three sentences.
2. Identify the input, component and output for the example.
3. Describe a failure case and a test that would detect it.

## Summary

- Choose between prompting, RAG, tool-using agents and fine-tuning according to the need for current knowledge, external actions, behavioral adaptation, cost and operational risk.
- Use RAG for current policy documents, tools for live ticket status and fine-tuning for repeated task-specific output behavior.
