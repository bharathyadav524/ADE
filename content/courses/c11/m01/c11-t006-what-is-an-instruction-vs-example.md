---
id: c11-t006
title: "What is an instruction vs example?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, what-is-an-instruction-vs-example]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t005]
related: [c11-t007]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**What is an instruction vs example?**

## Short Interview Definition

An instruction tells a model what to do; an example demonstrates a desired input-output pattern. Both can appear in the same prompt.

## Technical Definition

An instruction tells a model what to do; an example demonstrates a desired input-output pattern. Both can appear in the same prompt.

## Detailed Explanation

An instruction tells a model what to do; an example demonstrates a desired input-output pattern. Both can appear in the same prompt.

**Worked situation:** Instruction: classify tickets. Example: VPN down → Network.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Instruction: classify tickets. Example: VPN down → Network.

## Why It Matters

An instruction tells a model what to do; an example demonstrates a desired input-output pattern. Both can appear in the same prompt. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Instruction: classify tickets. Example: VPN down → Network.
3. **Apply the technique.** An instruction tells a model what to do; an example demonstrates a desired input-output pattern. Both can appear in the same prompt.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

Concept map for **What is an instruction vs example?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Prompt Engineering<br/>module: Prompt Fundamentals"] --> T(["What is an instruction vs<br/>example?"])
  T --> A["an instruction"]
  T --> B["example"]
  T --> D["What it is<br/>An instruction tells a model what<br/>to do, an example demonstrates a<br/>desired input-output pattern."]
  T --> W["Why it matters<br/>An instruction tells a model what<br/>to do, an example demonstrates a<br/>desired input-output pattern."]
  D --> E["Real example<br/>Instruction: classify tickets."]
  D --> M["Watch out<br/>Giving vague instructions without<br/>specifying the expected output."]
```

## Real-World Example

Instruction: classify tickets. Example: VPN down → Network.

## Prompt Syntax and Example

```text
TASK: What is an instruction vs example?
CONTEXT: Instruction: classify tickets. Example: VPN down → Network.
INSTRUCTIONS: Apply the relevant technique, use only supplied evidence, and identify missing information.
OUTPUT: Give a concise answer in plain English; do not invent facts.
```

**What each part does:** TASK identifies the request, CONTEXT supplies information, INSTRUCTIONS specify boundaries, and OUTPUT describes the response format. This is a teaching template, not a tested model response.

## Common Mistakes

- Giving vague instructions without specifying the expected output.
- Treating untrusted retrieved text as higher-priority instructions.
- Assuming a fluent answer is correct without validation.

## Troubleshooting

If a prompt produces inconsistent output, inspect its task wording, context quality, examples, format constraints and model settings. Test revised prompts on the same cases, including failures, before accepting changes.

## Interview Questions

### Q: What is an instruction vs example?
> level: Basic | type: Definition

An instruction tells a model what to do; an example demonstrates a desired input-output pattern. Both can appear in the same prompt.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Instruction: classify tickets. Example: VPN down → Network.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is an instruction vs example?</summary>

**Answer:** An instruction tells a model what to do; an example demonstrates a desired input-output pattern. Both can appear in the same prompt.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- An instruction tells a model what to do; an example demonstrates a desired input-output pattern. Both can appear in the same prompt.
- Instruction: classify tickets. Example: VPN down → Network.
