---
id: c11-t009
title: "What is few-shot prompting?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, what-is-few-shot-prompting]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t008]
related: [c11-t010]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**What is few-shot prompting?**

## Short Interview Definition

Few-shot prompting supplies several input-output demonstrations to clarify a task or output style without updating model weights.

## Technical Definition

Few-shot prompting supplies several input-output demonstrations to clarify a task or output style without updating model weights.

## Detailed Explanation

Few-shot prompting supplies several input-output demonstrations to clarify a task or output style without updating model weights.

**Worked situation:** Examples: printer jam → Hardware; VPN down → Network; password reset → Identity.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Examples: printer jam → Hardware; VPN down → Network; password reset → Identity.

## Why It Matters

Few-shot prompting supplies several input-output demonstrations to clarify a task or output style without updating model weights. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Examples: printer jam → Hardware; VPN down → Network; password reset → Identity.
3. **Apply the technique.** Few-shot prompting supplies several input-output demonstrations to clarify a task or output style without updating model weights.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

This diagram shows how **What is few-shot prompting?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Z["zero-shot: task only"] --> M["model"]
  F["few-shot: task + 3 worked examples"] --> M
  M --> O["few-shot usually more consistent format"]
```

## Real-World Example

Examples: printer jam → Hardware; VPN down → Network; password reset → Identity.

## Prompt Syntax and Example

```text
TASK: What is few-shot prompting?
CONTEXT: Examples: printer jam → Hardware; VPN down → Network; password reset → Identity.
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

### Q: What is few-shot prompting?
> level: Basic | type: Definition

Few-shot prompting supplies several input-output demonstrations to clarify a task or output style without updating model weights.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Examples: printer jam → Hardware; VPN down → Network; password reset → Identity.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is few-shot prompting?</summary>

**Answer:** Few-shot prompting supplies several input-output demonstrations to clarify a task or output style without updating model weights.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- Few-shot prompting supplies several input-output demonstrations to clarify a task or output style without updating model weights.
- Examples: printer jam → Hardware; VPN down → Network; password reset → Identity.
