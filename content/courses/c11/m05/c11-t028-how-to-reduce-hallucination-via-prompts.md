---
id: c11-t028
title: "How to reduce hallucination via prompts?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, how-to-reduce-hallucination-via-prompts]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t027]
related: [c11-t029]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**How to reduce hallucination via prompts?**

## Short Interview Definition

Prompts can reduce unsupported claims by requiring evidence, allowing abstention and clearly separating source material from instructions, but prompting alone cannot guarantee factual correctness.

## Technical Definition

Prompts can reduce unsupported claims by requiring evidence, allowing abstention and clearly separating source material from instructions, but prompting alone cannot guarantee factual correctness.

## Detailed Explanation

Prompts can reduce unsupported claims by requiring evidence, allowing abstention and clearly separating source material from instructions, but prompting alone cannot guarantee factual correctness.

**Worked situation:** Answer only from the provided document and say “not found” when evidence is missing.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Answer only from the provided document and say “not found” when evidence is missing.

## Why It Matters

Prompts can reduce unsupported claims by requiring evidence, allowing abstention and clearly separating source material from instructions, but prompting alone cannot guarantee factual correctness. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Answer only from the provided document and say “not found” when evidence is missing.
3. **Apply the technique.** Prompts can reduce unsupported claims by requiring evidence, allowing abstention and clearly separating source material from instructions, but prompting alone cannot guarantee factual correctness.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

This diagram shows how **How to reduce hallucination via prompts?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Q["question about recent policy"] --> M["LLM"]
  KC["knowledge frozen at training cutoff"] -.-> M
  CW["context window: limited tokens"] -.-> M
  M --> H["may answer confidently but wrongly (hallucination)"]
  RAG["fix: supply sources in context (RAG) + cite"] -.-> M
```

## Real-World Example

Answer only from the provided document and say “not found” when evidence is missing.

## Prompt Syntax and Example

```text
TASK: How to reduce hallucination via prompts?
CONTEXT: Answer only from the provided document and say “not found” when evidence is missing.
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

### Q: How to reduce hallucination via prompts?
> level: Basic | type: Definition

Prompts can reduce unsupported claims by requiring evidence, allowing abstention and clearly separating source material from instructions, but prompting alone cannot guarantee factual correctness.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Answer only from the provided document and say “not found” when evidence is missing.

## Check Your Understanding

<details>
<summary>What is the key idea behind how to reduce hallucination via prompts?</summary>

**Answer:** Prompts can reduce unsupported claims by requiring evidence, allowing abstention and clearly separating source material from instructions, but prompting alone cannot guarantee factual correctness.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- Prompts can reduce unsupported claims by requiring evidence, allowing abstention and clearly separating source material from instructions, but prompting alone cannot guarantee factual correctness.
- Answer only from the provided document and say “not found” when evidence is missing.
