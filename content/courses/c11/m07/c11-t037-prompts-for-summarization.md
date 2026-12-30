---
id: c11-t037
title: "Prompts for summarization"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, prompts-for-summarization]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t036]
related: [c11-t001]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**Prompts for summarization**

## Short Interview Definition

A summarization prompt specifies audience, scope, length and source-grounding requirements so the summary preserves relevant facts without invention.

## Technical Definition

A summarization prompt specifies audience, scope, length and source-grounding requirements so the summary preserves relevant facts without invention.

## Detailed Explanation

A summarization prompt specifies audience, scope, length and source-grounding requirements so the summary preserves relevant facts without invention.

**Worked situation:** Summarize an incident report with impact, root cause and action items.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Summarize an incident report with impact, root cause and action items.

## Why It Matters

A summarization prompt specifies audience, scope, length and source-grounding requirements so the summary preserves relevant facts without invention. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Summarize an incident report with impact, root cause and action items.
3. **Apply the technique.** A summarization prompt specifies audience, scope, length and source-grounding requirements so the summary preserves relevant facts without invention.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

This diagram shows how **Prompts for summarization** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  DOC["long document"] --> EX["extractive: select key sentences"]
  DOC --> AB["abstractive: LLM writes new summary"]
  EX & AB --> S["summary + check facts against source"]
```

## Real-World Example

Summarize an incident report with impact, root cause and action items.

## Prompt Syntax and Example

```text
TASK: Prompts for summarization
CONTEXT: Summarize an incident report with impact, root cause and action items.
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

### Q: Prompts for summarization
> level: Basic | type: Definition

A summarization prompt specifies audience, scope, length and source-grounding requirements so the summary preserves relevant facts without invention.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Summarize an incident report with impact, root cause and action items.

## Check Your Understanding

<details>
<summary>What is the key idea behind prompts for summarization?</summary>

**Answer:** A summarization prompt specifies audience, scope, length and source-grounding requirements so the summary preserves relevant facts without invention.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- A summarization prompt specifies audience, scope, length and source-grounding requirements so the summary preserves relevant facts without invention.
- Summarize an incident report with impact, root cause and action items.
