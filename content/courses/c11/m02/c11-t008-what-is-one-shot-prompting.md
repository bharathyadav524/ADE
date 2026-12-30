---
id: c11-t008
title: "What is one-shot prompting?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, what-is-one-shot-prompting]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t007]
related: [c11-t009]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**What is one-shot prompting?**

## Short Interview Definition

One-shot prompting provides one demonstration of the desired task before asking the model to process a new input.

## Technical Definition

One-shot prompting provides one demonstration of the desired task before asking the model to process a new input.

## Detailed Explanation

One-shot prompting provides one demonstration of the desired task before asking the model to process a new input.

**Worked situation:** Example: printer jam → Hardware. Now classify: VPN down.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Example: printer jam → Hardware. Now classify: VPN down.

## Why It Matters

One-shot prompting provides one demonstration of the desired task before asking the model to process a new input. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Example: printer jam → Hardware. Now classify: VPN down.
3. **Apply the technique.** One-shot prompting provides one demonstration of the desired task before asking the model to process a new input.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

This diagram shows how **What is one-shot prompting?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Z["zero-shot: task only"] --> M["model"]
  F["few-shot: task + 3 worked examples"] --> M
  M --> O["few-shot usually more consistent format"]
```

## Real-World Example

Example: printer jam → Hardware. Now classify: VPN down.

## Prompt Syntax and Example

```text
TASK: What is one-shot prompting?
CONTEXT: Example: printer jam → Hardware. Now classify: VPN down.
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

### Q: What is one-shot prompting?
> level: Basic | type: Definition

One-shot prompting provides one demonstration of the desired task before asking the model to process a new input.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Example: printer jam → Hardware. Now classify: VPN down.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is one-shot prompting?</summary>

**Answer:** One-shot prompting provides one demonstration of the desired task before asking the model to process a new input.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- One-shot prompting provides one demonstration of the desired task before asking the model to process a new input.
- Example: printer jam → Hardware. Now classify: VPN down.
