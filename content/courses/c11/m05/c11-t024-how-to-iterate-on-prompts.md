---
id: c11-t024
title: "How to iterate on prompts?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, how-to-iterate-on-prompts]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t023]
related: [c11-t025]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**How to iterate on prompts?**

## Short Interview Definition

Prompt iteration changes one aspect of a prompt at a time, measures outcomes on a representative test set and keeps improvements that meet quality and cost goals.

## Technical Definition

Prompt iteration changes one aspect of a prompt at a time, measures outcomes on a representative test set and keeps improvements that meet quality and cost goals.

## Detailed Explanation

Prompt iteration changes one aspect of a prompt at a time, measures outcomes on a representative test set and keeps improvements that meet quality and cost goals.

**Worked situation:** Compare an old ticket-classification prompt with a version that defines ambiguous categories.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Compare an old ticket-classification prompt with a version that defines ambiguous categories.

## Why It Matters

Prompt iteration changes one aspect of a prompt at a time, measures outcomes on a representative test set and keeps improvements that meet quality and cost goals. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Compare an old ticket-classification prompt with a version that defines ambiguous categories.
3. **Apply the technique.** Prompt iteration changes one aspect of a prompt at a time, measures outcomes on a representative test set and keeps improvements that meet quality and cost goals.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

```mermaid
flowchart LR
  P["Prompt version"] --> E["Test cases"] --> M["Measure results"] --> R["Revise one variable"]
  R -.-> E
```

## Real-World Example

Compare an old ticket-classification prompt with a version that defines ambiguous categories.

## Prompt Syntax and Example

```text
TASK: How to iterate on prompts?
CONTEXT: Compare an old ticket-classification prompt with a version that defines ambiguous categories.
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

### Q: How to iterate on prompts?
> level: Basic | type: Definition

Prompt iteration changes one aspect of a prompt at a time, measures outcomes on a representative test set and keeps improvements that meet quality and cost goals.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Compare an old ticket-classification prompt with a version that defines ambiguous categories.

## Check Your Understanding

<details>
<summary>What is the key idea behind how to iterate on prompts?</summary>

**Answer:** Prompt iteration changes one aspect of a prompt at a time, measures outcomes on a representative test set and keeps improvements that meet quality and cost goals.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- Prompt iteration changes one aspect of a prompt at a time, measures outcomes on a representative test set and keeps improvements that meet quality and cost goals.
- Compare an old ticket-classification prompt with a version that defines ambiguous categories.
