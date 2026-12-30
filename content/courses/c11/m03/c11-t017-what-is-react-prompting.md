---
id: c11-t017
title: "What is ReAct prompting?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, what-is-react-prompting]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t016]
related: [c11-t018]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**What is ReAct prompting?**

## Short Interview Definition

ReAct is a prompting and agent pattern that interleaves model reasoning with tool actions and observations, requiring application-controlled tool execution and permission checks.

## Technical Definition

ReAct is a prompting and agent pattern that interleaves model reasoning with tool actions and observations, requiring application-controlled tool execution and permission checks.

## Detailed Explanation

ReAct is a prompting and agent pattern that interleaves model reasoning with tool actions and observations, requiring application-controlled tool execution and permission checks.

**Worked situation:** Look up a ticket, inspect the returned status and then answer the user.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Look up a ticket, inspect the returned status and then answer the user.

## Why It Matters

ReAct is a prompting and agent pattern that interleaves model reasoning with tool actions and observations, requiring application-controlled tool execution and permission checks. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Look up a ticket, inspect the returned status and then answer the user.
3. **Apply the technique.** ReAct is a prompting and agent pattern that interleaves model reasoning with tool actions and observations, requiring application-controlled tool execution and permission checks.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

This diagram shows how **What is ReAct prompting?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  G["goal"] --> T["think / plan"]
  T --> ACT["call tool"]
  ACT --> OBS["observe result"]
  OBS --> CHK{"goal met?"}
  CHK -->|"no"| T
  CHK -->|"yes"| ANS["final answer"]
  MEM[("memory")] -.-> T
```

## Real-World Example

Look up a ticket, inspect the returned status and then answer the user.

## Prompt Syntax and Example

```text
TASK: What is ReAct prompting?
CONTEXT: Look up a ticket, inspect the returned status and then answer the user.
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

### Q: What is ReAct prompting?
> level: Basic | type: Definition

ReAct is a prompting and agent pattern that interleaves model reasoning with tool actions and observations, requiring application-controlled tool execution and permission checks.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Look up a ticket, inspect the returned status and then answer the user.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is react prompting?</summary>

**Answer:** ReAct is a prompting and agent pattern that interleaves model reasoning with tool actions and observations, requiring application-controlled tool execution and permission checks.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- ReAct is a prompting and agent pattern that interleaves model reasoning with tool actions and observations, requiring application-controlled tool execution and permission checks.
- Look up a ticket, inspect the returned status and then answer the user.
