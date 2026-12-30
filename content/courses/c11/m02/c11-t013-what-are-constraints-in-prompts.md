---
id: c11-t013
title: "What are constraints in prompts?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, what-are-constraints-in-prompts]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t012]
related: [c11-t014]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**What are constraints in prompts?**

## Short Interview Definition

Prompt constraints define explicit limits such as allowed categories, maximum length, evidence requirements and prohibited assumptions.

## Technical Definition

Prompt constraints define explicit limits such as allowed categories, maximum length, evidence requirements and prohibited assumptions.

## Detailed Explanation

Prompt constraints define explicit limits such as allowed categories, maximum length, evidence requirements and prohibited assumptions.

**Worked situation:** Use only Network, Hardware or Software and return one label.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Use only Network, Hardware or Software and return one label.

## Why It Matters

Prompt constraints define explicit limits such as allowed categories, maximum length, evidence requirements and prohibited assumptions. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Use only Network, Hardware or Software and return one label.
3. **Apply the technique.** Prompt constraints define explicit limits such as allowed categories, maximum length, evidence requirements and prohibited assumptions.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

Concept map for **What are constraints in prompts?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Prompt Engineering<br/>module: Core Techniques"] --> T(["What are constraints in<br/>prompts?"])
  T --> D["What it is<br/>Prompt constraints define explicit<br/>limits such as allowed categories,<br/>maximum length, evidence<br/>requirements and ..."]
  T --> W["Why it matters<br/>Prompt constraints define explicit<br/>limits such as allowed categories,<br/>maximum length, evidence ..."]
  D --> E["Real example<br/>Use only Network, Hardware or<br/>Software and return one label."]
  D --> M["Watch out<br/>Giving vague instructions without<br/>specifying the expected output."]
```

## Real-World Example

Use only Network, Hardware or Software and return one label.

## Prompt Syntax and Example

```text
TASK: What are constraints in prompts?
CONTEXT: Use only Network, Hardware or Software and return one label.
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

### Q: What are constraints in prompts?
> level: Basic | type: Definition

Prompt constraints define explicit limits such as allowed categories, maximum length, evidence requirements and prohibited assumptions.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Use only Network, Hardware or Software and return one label.

## Check Your Understanding

<details>
<summary>What is the key idea behind what are constraints in prompts?</summary>

**Answer:** Prompt constraints define explicit limits such as allowed categories, maximum length, evidence requirements and prohibited assumptions.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- Prompt constraints define explicit limits such as allowed categories, maximum length, evidence requirements and prohibited assumptions.
- Use only Network, Hardware or Software and return one label.
