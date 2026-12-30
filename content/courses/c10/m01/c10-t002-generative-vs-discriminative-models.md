---
id: c10-t002
title: "Generative vs discriminative models"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [generative-ai, generative-vs-discriminative-models]
objectives:
  - Explain the concept accurately in an interview.
  - Identify the main components and real use case.
prerequisites: [c10-t001]
related: [c10-t003]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting detailed review.
---

## Interview Question

**Generative vs discriminative models**

## Short Interview Definition

Generative models learn or approximate a data distribution and can sample new examples; discriminative models learn decision boundaries or conditional targets, such as class labels.

## Technical Definition

Generative models learn or approximate a data distribution and can sample new examples; discriminative models learn decision boundaries or conditional targets, such as class labels.

## Detailed Explanation

Generative models learn or approximate a data distribution and can sample new examples; discriminative models learn decision boundaries or conditional targets, such as class labels.

**Practical context:** A classifier predicts whether an image contains a cat; an image generator creates a new cat picture.

## Simple Explanation

Think about the task in this example: A classifier predicts whether an image contains a cat; an image generator creates a new cat picture. The system needs clear inputs, a suitable model or component, and a way to verify its output.

## Why It Matters

Generative models learn or approximate a data distribution and can sample new examples; discriminative models learn decision boundaries or conditional targets, such as class labels. This distinction affects the reliability, cost, architecture or safety of a real GenAI application.

## How It Works Internally

1. **Input:** Identify the user request, data or modality in the example.
2. **Process:** Apply the model, representation or workflow described in the definition.
3. **Output:** Check whether the result meets the task requirement.
4. **Validation:** Test correctness, permissions, latency and failure cases before deployment.

## Visual Explanation

Concept map for **Generative vs discriminative models**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Generative AI<br/>module: GenAI Fundamentals"] --> T(["Generative vs discriminative<br/>models"])
  T --> A["Generative"]
  T --> B["discriminative models"]
  T --> D["What it is<br/>Generative models learn or<br/>approximate a data distribution<br/>and can sample new examples,<br/>discriminative models learn ..."]
  T --> W["Why it matters<br/>Generative models learn or<br/>approximate a data distribution<br/>and can sample new examples ..."]
  D --> E["Real example<br/>A classifier predicts whether an<br/>image contains a cat, an image<br/>generator creates a new cat<br/>picture."]
  D --> M["Watch out<br/>Treating a fluent generated<br/>response as verified fact."]
```

## Real-World Example

A classifier predicts whether an image contains a cat; an image generator creates a new cat picture.

## Common Mistakes

- Treating a fluent generated response as verified fact.
- Using an LLM without validating external data or tool permissions.
- Assuming all model providers use identical APIs or safety behavior.

## Troubleshooting

If a GenAI application fails, inspect input format, model or deployment configuration, authentication, context length, response schema, tool permissions and logs. Reproduce the problem with a small known example and verify any generated claims against trusted evidence.

## Interview Questions

### Q: Generative vs discriminative models
> level: Basic | type: Definition

Generative models learn or approximate a data distribution and can sample new examples; discriminative models learn decision boundaries or conditional targets, such as class labels.

### Q: Give a real-world application.
> level: Intermediate | type: Scenario-based

A classifier predicts whether an image contains a cat; an image generator creates a new cat picture.

## Check Your Understanding

<details>
<summary>What is the key idea behind generative vs discriminative models?</summary>

**Answer:** Generative models learn or approximate a data distribution and can sample new examples; discriminative models learn decision boundaries or conditional targets, such as class labels.

</details>

## Practice

1. Explain the definition in two or three sentences.
2. Identify the input, component and output for the example.
3. Describe a failure case and a test that would detect it.

## Summary

- Generative models learn or approximate a data distribution and can sample new examples; discriminative models learn decision boundaries or conditional targets, such as class labels.
- A classifier predicts whether an image contains a cat; an image generator creates a new cat picture.
