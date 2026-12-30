---
id: c11-t003
title: "Anatomy of a good prompt"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, anatomy-of-a-good-prompt]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t002]
related: [c11-t004]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**Anatomy of a good prompt**

## Short Interview Definition

A well-specified prompt identifies the task, relevant context, boundaries, desired output format and success criteria, while avoiding unnecessary ambiguity.

## Technical Definition

A well-specified prompt identifies the task, relevant context, boundaries, desired output format and success criteria, while avoiding unnecessary ambiguity.

## Detailed Explanation

A well-specified prompt identifies the task, relevant context, boundaries, desired output format and success criteria, while avoiding unnecessary ambiguity.

**Worked situation:** Summarize the supplied outage report in JSON with impact and root_cause fields.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Summarize the supplied outage report in JSON with impact and root_cause fields.

## Why It Matters

A well-specified prompt identifies the task, relevant context, boundaries, desired output format and success criteria, while avoiding unnecessary ambiguity. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Summarize the supplied outage report in JSON with impact and root_cause fields.
3. **Apply the technique.** A well-specified prompt identifies the task, relevant context, boundaries, desired output format and success criteria, while avoiding unnecessary ambiguity.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

This diagram shows how **Anatomy of a good prompt** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  P["prompt"] --> R["role / system instruction"]
  P --> C["context / data"]
  P --> T["task"]
  P --> F["output format"]
  P --> X["examples (few-shot)"]
  P --> K["constraints"]
```

## Real-World Example

Summarize the supplied outage report in JSON with impact and root_cause fields.

## Prompt Syntax and Example

```text
TASK: Anatomy of a good prompt
CONTEXT: Summarize the supplied outage report in JSON with impact and root_cause fields.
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

### Q: Anatomy of a good prompt
> level: Basic | type: Definition

A well-specified prompt identifies the task, relevant context, boundaries, desired output format and success criteria, while avoiding unnecessary ambiguity.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Summarize the supplied outage report in JSON with impact and root_cause fields.

## Check Your Understanding

<details>
<summary>What is the key idea behind anatomy of a good prompt?</summary>

**Answer:** A well-specified prompt identifies the task, relevant context, boundaries, desired output format and success criteria, while avoiding unnecessary ambiguity.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- A well-specified prompt identifies the task, relevant context, boundaries, desired output format and success criteria, while avoiding unnecessary ambiguity.
- Summarize the supplied outage report in JSON with impact and root_cause fields.
