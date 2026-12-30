---
id: c11-t015
title: "What is self-consistency?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, what-is-self-consistency]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t014]
related: [c11-t016]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**What is self-consistency?**

## Short Interview Definition

Self-consistency generates multiple candidate solutions or reasoning paths and selects an answer by agreement or scoring, trading extra inference cost for potential robustness.

## Technical Definition

Self-consistency generates multiple candidate solutions or reasoning paths and selects an answer by agreement or scoring, trading extra inference cost for potential robustness.

## Detailed Explanation

Self-consistency generates multiple candidate solutions or reasoning paths and selects an answer by agreement or scoring, trading extra inference cost for potential robustness.

**Worked situation:** Generate several independent estimates and compare their final numeric results.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Generate several independent estimates and compare their final numeric results.

## Why It Matters

Self-consistency generates multiple candidate solutions or reasoning paths and selects an answer by agreement or scoring, trading extra inference cost for potential robustness. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Generate several independent estimates and compare their final numeric results.
3. **Apply the technique.** Self-consistency generates multiple candidate solutions or reasoning paths and selects an answer by agreement or scoring, trading extra inference cost for potential robustness.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

Concept map for **What is self-consistency?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Prompt Engineering<br/>module: Reasoning Techniques"] --> T(["What is self-consistency?"])
  T --> D["What it is<br/>Self-consistency generates<br/>multiple candidate solutions or<br/>reasoning paths and selects an<br/>answer by agreement or ..."]
  T --> W["Why it matters<br/>Self-consistency generates<br/>multiple candidate solutions or<br/>reasoning paths and selects an<br/>answer by ..."]
  D --> E["Real example<br/>Generate several independent<br/>estimates and compare their final<br/>numeric results."]
  D --> M["Watch out<br/>Giving vague instructions without<br/>specifying the expected output."]
```

## Real-World Example

Generate several independent estimates and compare their final numeric results.

## Prompt Syntax and Example

```text
TASK: What is self-consistency?
CONTEXT: Generate several independent estimates and compare their final numeric results.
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

### Q: What is self-consistency?
> level: Basic | type: Definition

Self-consistency generates multiple candidate solutions or reasoning paths and selects an answer by agreement or scoring, trading extra inference cost for potential robustness.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Generate several independent estimates and compare their final numeric results.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is self-consistency?</summary>

**Answer:** Self-consistency generates multiple candidate solutions or reasoning paths and selects an answer by agreement or scoring, trading extra inference cost for potential robustness.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- Self-consistency generates multiple candidate solutions or reasoning paths and selects an answer by agreement or scoring, trading extra inference cost for potential robustness.
- Generate several independent estimates and compare their final numeric results.
