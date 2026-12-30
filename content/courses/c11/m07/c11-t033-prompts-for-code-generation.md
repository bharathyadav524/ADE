---
id: c11-t033
title: "Prompts for code generation"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, prompts-for-code-generation]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t032]
related: [c11-t034]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**Prompts for code generation**

## Short Interview Definition

A code-generation prompt specifies language, runtime, inputs, expected behavior, constraints, tests and error handling to guide generation of verifiable code.

## Technical Definition

A code-generation prompt specifies language, runtime, inputs, expected behavior, constraints, tests and error handling to guide generation of verifiable code.

## Detailed Explanation

A code-generation prompt specifies language, runtime, inputs, expected behavior, constraints, tests and error handling to guide generation of verifiable code.

**Worked situation:** Write a Python function that validates ticket IDs and include unit tests.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Write a Python function that validates ticket IDs and include unit tests.

## Why It Matters

A code-generation prompt specifies language, runtime, inputs, expected behavior, constraints, tests and error handling to guide generation of verifiable code. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Write a Python function that validates ticket IDs and include unit tests.
3. **Apply the technique.** A code-generation prompt specifies language, runtime, inputs, expected behavior, constraints, tests and error handling to guide generation of verifiable code.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

Concept map for **Prompts for code generation**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Prompt Engineering<br/>module: Prompt Patterns for Engineers"] --> T(["Prompts for code generation"])
  T --> D["What it is<br/>A code-generation prompt specifies<br/>language, runtime, inputs,<br/>expected behavior, constraints,<br/>tests and error handling ..."]
  T --> W["Why it matters<br/>A code-generation prompt specifies<br/>language, runtime, inputs,<br/>expected behavior, constraints,<br/>tests ..."]
  D --> E["Real example<br/>Write a Python function that<br/>validates ticket IDs and include<br/>unit tests."]
  D --> M["Watch out<br/>Giving vague instructions without<br/>specifying the expected output."]
```

## Real-World Example

Write a Python function that validates ticket IDs and include unit tests.

## Prompt Syntax and Example

```text
TASK: Prompts for code generation
CONTEXT: Write a Python function that validates ticket IDs and include unit tests.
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

### Q: Prompts for code generation
> level: Basic | type: Definition

A code-generation prompt specifies language, runtime, inputs, expected behavior, constraints, tests and error handling to guide generation of verifiable code.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Write a Python function that validates ticket IDs and include unit tests.

## Check Your Understanding

<details>
<summary>What is the key idea behind prompts for code generation?</summary>

**Answer:** A code-generation prompt specifies language, runtime, inputs, expected behavior, constraints, tests and error handling to guide generation of verifiable code.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- A code-generation prompt specifies language, runtime, inputs, expected behavior, constraints, tests and error handling to guide generation of verifiable code.
- Write a Python function that validates ticket IDs and include unit tests.
