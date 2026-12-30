---
id: c11-t005
title: "What is context in a prompt?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, what-is-context-in-a-prompt]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t004]
related: [c11-t006]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**What is context in a prompt?**

## Short Interview Definition

Prompt context is task-relevant information supplied with an instruction, such as source documents, definitions or prior conversation turns.

## Technical Definition

Prompt context is task-relevant information supplied with an instruction, such as source documents, definitions or prior conversation turns.

## Detailed Explanation

Prompt context is task-relevant information supplied with an instruction, such as source documents, definitions or prior conversation turns.

**Worked situation:** Use this incident report as the only evidence for the summary.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Use this incident report as the only evidence for the summary.

## Why It Matters

Prompt context is task-relevant information supplied with an instruction, such as source documents, definitions or prior conversation turns. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Use this incident report as the only evidence for the summary.
3. **Apply the technique.** Prompt context is task-relevant information supplied with an instruction, such as source documents, definitions or prior conversation turns.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

Concept map for **What is context in a prompt?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Prompt Engineering<br/>module: Prompt Fundamentals"] --> T(["What is context in a prompt?"])
  T --> D["What it is<br/>Prompt context is task-relevant<br/>information supplied with an<br/>instruction, such as source<br/>documents, definitions or ..."]
  T --> W["Why it matters<br/>Prompt context is task-relevant<br/>information supplied with an<br/>instruction, such as source<br/>documents ..."]
  D --> E["Real example<br/>Use this incident report as the<br/>only evidence for the summary."]
  D --> M["Watch out<br/>Giving vague instructions without<br/>specifying the expected output."]
```

## Real-World Example

Use this incident report as the only evidence for the summary.

## Prompt Syntax and Example

```text
TASK: What is context in a prompt?
CONTEXT: Use this incident report as the only evidence for the summary.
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

### Q: What is context in a prompt?
> level: Basic | type: Definition

Prompt context is task-relevant information supplied with an instruction, such as source documents, definitions or prior conversation turns.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Use this incident report as the only evidence for the summary.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is context in a prompt?</summary>

**Answer:** Prompt context is task-relevant information supplied with an instruction, such as source documents, definitions or prior conversation turns.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- Prompt context is task-relevant information supplied with an instruction, such as source documents, definitions or prior conversation turns.
- Use this incident report as the only evidence for the summary.
