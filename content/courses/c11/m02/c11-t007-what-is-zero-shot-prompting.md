---
id: c11-t007
title: "What is zero-shot prompting?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, what-is-zero-shot-prompting]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t006]
related: [c11-t008]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**What is zero-shot prompting?**

## Short Interview Definition

Zero-shot prompting asks a model to perform a task without supplying worked examples in the current prompt.

## Technical Definition

Zero-shot prompting asks a model to perform a task without supplying worked examples in the current prompt.

## Detailed Explanation

Zero-shot prompting asks a model to perform a task without supplying worked examples in the current prompt.

**Worked situation:** Classify “VPN disconnected” as Network, Hardware or Software.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Classify “VPN disconnected” as Network, Hardware or Software.

## Why It Matters

Zero-shot prompting asks a model to perform a task without supplying worked examples in the current prompt. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Classify “VPN disconnected” as Network, Hardware or Software.
3. **Apply the technique.** Zero-shot prompting asks a model to perform a task without supplying worked examples in the current prompt.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

This diagram shows how **What is zero-shot prompting?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Z["zero-shot: task only"] --> M["model"]
  F["few-shot: task + 3 worked examples"] --> M
  M --> O["few-shot usually more consistent format"]
```

## Real-World Example

Classify “VPN disconnected” as Network, Hardware or Software.

## Prompt Syntax and Example

```text
TASK: What is zero-shot prompting?
CONTEXT: Classify “VPN disconnected” as Network, Hardware or Software.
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

### Q: What is zero-shot prompting?
> level: Basic | type: Definition

Zero-shot prompting asks a model to perform a task without supplying worked examples in the current prompt.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Classify “VPN disconnected” as Network, Hardware or Software.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is zero-shot prompting?</summary>

**Answer:** Zero-shot prompting asks a model to perform a task without supplying worked examples in the current prompt.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- Zero-shot prompting asks a model to perform a task without supplying worked examples in the current prompt.
- Classify “VPN disconnected” as Network, Hardware or Software.
