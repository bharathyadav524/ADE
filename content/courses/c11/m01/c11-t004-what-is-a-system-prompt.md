---
id: c11-t004
title: "What is a system prompt?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, what-is-a-system-prompt]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t003]
related: [c11-t005]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**What is a system prompt?**

## Short Interview Definition

A system prompt is application-level instruction content that sets broad behavior or constraints for a chat model, subject to the provider’s instruction hierarchy and safety controls.

## Technical Definition

A system prompt is application-level instruction content that sets broad behavior or constraints for a chat model, subject to the provider’s instruction hierarchy and safety controls.

## Detailed Explanation

A system prompt is application-level instruction content that sets broad behavior or constraints for a chat model, subject to the provider’s instruction hierarchy and safety controls.

**Worked situation:** Respond in simple English and do not invent ticket IDs.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Respond in simple English and do not invent ticket IDs.

## Why It Matters

A system prompt is application-level instruction content that sets broad behavior or constraints for a chat model, subject to the provider’s instruction hierarchy and safety controls. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Respond in simple English and do not invent ticket IDs.
3. **Apply the technique.** A system prompt is application-level instruction content that sets broad behavior or constraints for a chat model, subject to the provider’s instruction hierarchy and safety controls.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

Concept map for **What is a system prompt?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Prompt Engineering<br/>module: Prompt Fundamentals"] --> T(["What is a system prompt?"])
  T --> D["What it is<br/>A system prompt is<br/>application-level instruction<br/>content that sets broad behavior<br/>or constraints for a chat model<br/>..."]
  T --> W["Why it matters<br/>A system prompt is<br/>application-level instruction<br/>content that sets broad behavior<br/>or constraints ..."]
  D --> E["Real example<br/>Respond in simple English and do<br/>not invent ticket IDs."]
  D --> M["Watch out<br/>Giving vague instructions without<br/>specifying the expected output."]
```

## Real-World Example

Respond in simple English and do not invent ticket IDs.

## Prompt Syntax and Example

```text
TASK: What is a system prompt?
CONTEXT: Respond in simple English and do not invent ticket IDs.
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

### Q: What is a system prompt?
> level: Basic | type: Definition

A system prompt is application-level instruction content that sets broad behavior or constraints for a chat model, subject to the provider’s instruction hierarchy and safety controls.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Respond in simple English and do not invent ticket IDs.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is a system prompt?</summary>

**Answer:** A system prompt is application-level instruction content that sets broad behavior or constraints for a chat model, subject to the provider’s instruction hierarchy and safety controls.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- A system prompt is application-level instruction content that sets broad behavior or constraints for a chat model, subject to the provider’s instruction hierarchy and safety controls.
- Respond in simple English and do not invent ticket IDs.
