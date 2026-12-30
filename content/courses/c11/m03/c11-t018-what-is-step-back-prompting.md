---
id: c11-t018
title: "What is step-back prompting?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, what-is-step-back-prompting]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t017]
related: [c11-t019]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**What is step-back prompting?**

## Short Interview Definition

Step-back prompting asks for a more general principle or abstraction before addressing a specific problem, which can improve task framing.

## Technical Definition

Step-back prompting asks for a more general principle or abstraction before addressing a specific problem, which can improve task framing.

## Detailed Explanation

Step-back prompting asks for a more general principle or abstraction before addressing a specific problem, which can improve task framing.

**Worked situation:** First explain how indexes affect lookups, then diagnose a slow query.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: First explain how indexes affect lookups, then diagnose a slow query.

## Why It Matters

Step-back prompting asks for a more general principle or abstraction before addressing a specific problem, which can improve task framing. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** First explain how indexes affect lookups, then diagnose a slow query.
3. **Apply the technique.** Step-back prompting asks for a more general principle or abstraction before addressing a specific problem, which can improve task framing.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

Concept map for **What is step-back prompting?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Prompt Engineering<br/>module: Reasoning Techniques"] --> T(["What is step-back prompting?"])
  T --> D["What it is<br/>Step-back prompting asks for a<br/>more general principle or<br/>abstraction before addressing a<br/>specific problem, which can ..."]
  T --> W["Why it matters<br/>Step-back prompting asks for a<br/>more general principle or<br/>abstraction before addressing a<br/>specific ..."]
  D --> E["Real example<br/>First explain how indexes affect<br/>lookups, then diagnose a slow<br/>query."]
  D --> M["Watch out<br/>Giving vague instructions without<br/>specifying the expected output."]
```

## Real-World Example

First explain how indexes affect lookups, then diagnose a slow query.

## Prompt Syntax and Example

```text
TASK: What is step-back prompting?
CONTEXT: First explain how indexes affect lookups, then diagnose a slow query.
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

### Q: What is step-back prompting?
> level: Basic | type: Definition

Step-back prompting asks for a more general principle or abstraction before addressing a specific problem, which can improve task framing.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

First explain how indexes affect lookups, then diagnose a slow query.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is step-back prompting?</summary>

**Answer:** Step-back prompting asks for a more general principle or abstraction before addressing a specific problem, which can improve task framing.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- Step-back prompting asks for a more general principle or abstraction before addressing a specific problem, which can improve task framing.
- First explain how indexes affect lookups, then diagnose a slow query.
