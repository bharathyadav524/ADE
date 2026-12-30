---
id: c11-t012
title: "What is output formatting?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, what-is-output-formatting]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t011]
related: [c11-t013]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**What is output formatting?**

## Short Interview Definition

Output formatting instructions specify the structure, fields, length or representation expected from a model response; application validation is still required.

## Technical Definition

Output formatting instructions specify the structure, fields, length or representation expected from a model response; application validation is still required.

## Detailed Explanation

Output formatting instructions specify the structure, fields, length or representation expected from a model response; application validation is still required.

**Worked situation:** Return a JSON object with keys category and confidence.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Return a JSON object with keys category and confidence.

## Why It Matters

Output formatting instructions specify the structure, fields, length or representation expected from a model response; application validation is still required. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Return a JSON object with keys category and confidence.
3. **Apply the technique.** Output formatting instructions specify the structure, fields, length or representation expected from a model response; application validation is still required.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

Concept map for **What is output formatting?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Prompt Engineering<br/>module: Core Techniques"] --> T(["What is output formatting?"])
  T --> D["What it is<br/>Output formatting instructions<br/>specify the structure, fields,<br/>length or representation expected<br/>from a model response ..."]
  T --> W["Why it matters<br/>Output formatting instructions<br/>specify the structure, fields,<br/>length or representation expected<br/>..."]
  D --> E["Real example<br/>Return a JSON object with keys<br/>category and confidence."]
  D --> M["Watch out<br/>Giving vague instructions without<br/>specifying the expected output."]
```

## Real-World Example

Return a JSON object with keys category and confidence.

## Prompt Syntax and Example

```text
TASK: What is output formatting?
CONTEXT: Return a JSON object with keys category and confidence.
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

### Q: What is output formatting?
> level: Basic | type: Definition

Output formatting instructions specify the structure, fields, length or representation expected from a model response; application validation is still required.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Return a JSON object with keys category and confidence.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is output formatting?</summary>

**Answer:** Output formatting instructions specify the structure, fields, length or representation expected from a model response; application validation is still required.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- Output formatting instructions specify the structure, fields, length or representation expected from a model response; application validation is still required.
- Return a JSON object with keys category and confidence.
