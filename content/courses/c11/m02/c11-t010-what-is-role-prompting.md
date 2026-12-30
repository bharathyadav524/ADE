---
id: c11-t010
title: "What is role prompting?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, what-is-role-prompting]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t009]
related: [c11-t011]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**What is role prompting?**

## Short Interview Definition

Role prompting specifies a perspective or professional role to guide style or focus, but does not grant real credentials, authority or tool access.

## Technical Definition

Role prompting specifies a perspective or professional role to guide style or focus, but does not grant real credentials, authority or tool access.

## Detailed Explanation

Role prompting specifies a perspective or professional role to guide style or focus, but does not grant real credentials, authority or tool access.

**Worked situation:** Explain the query as a patient SQL tutor.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Explain the query as a patient SQL tutor.

## Why It Matters

Role prompting specifies a perspective or professional role to guide style or focus, but does not grant real credentials, authority or tool access. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Explain the query as a patient SQL tutor.
3. **Apply the technique.** Role prompting specifies a perspective or professional role to guide style or focus, but does not grant real credentials, authority or tool access.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

Concept map for **What is role prompting?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Prompt Engineering<br/>module: Core Techniques"] --> T(["What is role prompting?"])
  T --> D["What it is<br/>Role prompting specifies a<br/>perspective or professional role<br/>to guide style or focus, but does<br/>not grant real ..."]
  T --> W["Why it matters<br/>Role prompting specifies a<br/>perspective or professional role<br/>to guide style or focus, but does<br/>not ..."]
  D --> E["Real example<br/>Explain the query as a patient SQL<br/>tutor."]
  D --> M["Watch out<br/>Giving vague instructions without<br/>specifying the expected output."]
```

## Real-World Example

Explain the query as a patient SQL tutor.

## Prompt Syntax and Example

```text
TASK: What is role prompting?
CONTEXT: Explain the query as a patient SQL tutor.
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

### Q: What is role prompting?
> level: Basic | type: Definition

Role prompting specifies a perspective or professional role to guide style or focus, but does not grant real credentials, authority or tool access.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Explain the query as a patient SQL tutor.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is role prompting?</summary>

**Answer:** Role prompting specifies a perspective or professional role to guide style or focus, but does not grant real credentials, authority or tool access.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- Role prompting specifies a perspective or professional role to guide style or focus, but does not grant real credentials, authority or tool access.
- Explain the query as a patient SQL tutor.
