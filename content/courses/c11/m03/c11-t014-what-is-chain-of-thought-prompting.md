---
id: c11-t014
title: "What is chain-of-thought prompting?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, what-is-chain-of-thought-prompting]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t013]
related: [c11-t015]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**What is chain-of-thought prompting?**

## Short Interview Definition

Chain-of-thought prompting is a technique encouraging intermediate reasoning steps for multi-step tasks; modern applications can request concise justifications without exposing private internal reasoning.

## Technical Definition

Chain-of-thought prompting is a technique encouraging intermediate reasoning steps for multi-step tasks; modern applications can request concise justifications without exposing private internal reasoning.

## Detailed Explanation

Chain-of-thought prompting is a technique encouraging intermediate reasoning steps for multi-step tasks; modern applications can request concise justifications without exposing private internal reasoning.

**Worked situation:** Solve a numerical problem and give the final answer with a short check.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Solve a numerical problem and give the final answer with a short check.

## Why It Matters

Chain-of-thought prompting is a technique encouraging intermediate reasoning steps for multi-step tasks; modern applications can request concise justifications without exposing private internal reasoning. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Solve a numerical problem and give the final answer with a short check.
3. **Apply the technique.** Chain-of-thought prompting is a technique encouraging intermediate reasoning steps for multi-step tasks; modern applications can request concise justifications without exposing private internal reasoning.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

This diagram shows how **What is chain-of-thought prompting?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Q["complex question"] --> S1["sub-step 1"] --> S2["sub-step 2"] --> S3["sub-step 3"] --> A["final answer + check"]
```

## Real-World Example

Solve a numerical problem and give the final answer with a short check.

## Prompt Syntax and Example

```text
TASK: What is chain-of-thought prompting?
CONTEXT: Solve a numerical problem and give the final answer with a short check.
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

### Q: What is chain-of-thought prompting?
> level: Basic | type: Definition

Chain-of-thought prompting is a technique encouraging intermediate reasoning steps for multi-step tasks; modern applications can request concise justifications without exposing private internal reasoning.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Solve a numerical problem and give the final answer with a short check.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is chain-of-thought prompting?</summary>

**Answer:** Chain-of-thought prompting is a technique encouraging intermediate reasoning steps for multi-step tasks; modern applications can request concise justifications without exposing private internal reasoning.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- Chain-of-thought prompting is a technique encouraging intermediate reasoning steps for multi-step tasks; modern applications can request concise justifications without exposing private internal reasoning.
- Solve a numerical problem and give the final answer with a short check.
