---
id: c11-t016
title: "What is tree-of-thought?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, what-is-tree-of-thought]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t015]
related: [c11-t017]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**What is tree-of-thought?**

## Short Interview Definition

Tree-of-thought explores branching candidate steps or plans, evaluating and pruning alternatives instead of committing to one linear path.

## Technical Definition

Tree-of-thought explores branching candidate steps or plans, evaluating and pruning alternatives instead of committing to one linear path.

## Detailed Explanation

Tree-of-thought explores branching candidate steps or plans, evaluating and pruning alternatives instead of committing to one linear path.

**Worked situation:** Compare three troubleshooting hypotheses before selecting the best next diagnostic.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Compare three troubleshooting hypotheses before selecting the best next diagnostic.

## Why It Matters

Tree-of-thought explores branching candidate steps or plans, evaluating and pruning alternatives instead of committing to one linear path. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Compare three troubleshooting hypotheses before selecting the best next diagnostic.
3. **Apply the technique.** Tree-of-thought explores branching candidate steps or plans, evaluating and pruning alternatives instead of committing to one linear path.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

Concept map for **What is tree-of-thought?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Prompt Engineering<br/>module: Reasoning Techniques"] --> T(["What is tree-of-thought?"])
  T --> D["What it is<br/>Tree-of-thought explores branching<br/>candidate steps or plans,<br/>evaluating and pruning<br/>alternatives instead of committing<br/>..."]
  T --> W["Why it matters<br/>Tree-of-thought explores branching<br/>candidate steps or plans,<br/>evaluating and pruning<br/>alternatives ..."]
  D --> E["Real example<br/>Compare three troubleshooting<br/>hypotheses before selecting the<br/>best next diagnostic."]
  D --> M["Watch out<br/>Giving vague instructions without<br/>specifying the expected output."]
```

## Real-World Example

Compare three troubleshooting hypotheses before selecting the best next diagnostic.

## Prompt Syntax and Example

```text
TASK: What is tree-of-thought?
CONTEXT: Compare three troubleshooting hypotheses before selecting the best next diagnostic.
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

### Q: What is tree-of-thought?
> level: Basic | type: Definition

Tree-of-thought explores branching candidate steps or plans, evaluating and pruning alternatives instead of committing to one linear path.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Compare three troubleshooting hypotheses before selecting the best next diagnostic.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is tree-of-thought?</summary>

**Answer:** Tree-of-thought explores branching candidate steps or plans, evaluating and pruning alternatives instead of committing to one linear path.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- Tree-of-thought explores branching candidate steps or plans, evaluating and pruning alternatives instead of committing to one linear path.
- Compare three troubleshooting hypotheses before selecting the best next diagnostic.
