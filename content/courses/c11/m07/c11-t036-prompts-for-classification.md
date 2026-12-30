---
id: c11-t036
title: "Prompts for classification"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, prompts-for-classification]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t035]
related: [c11-t037]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**Prompts for classification**

## Short Interview Definition

A classification prompt defines permitted labels, decision criteria and how to handle ambiguous cases, then evaluates predictions against labeled examples.

## Technical Definition

A classification prompt defines permitted labels, decision criteria and how to handle ambiguous cases, then evaluates predictions against labeled examples.

## Detailed Explanation

A classification prompt defines permitted labels, decision criteria and how to handle ambiguous cases, then evaluates predictions against labeled examples.

**Worked situation:** Classify a ticket as Network, Hardware, Software or Needs Review.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Classify a ticket as Network, Hardware, Software or Needs Review.

## Why It Matters

A classification prompt defines permitted labels, decision criteria and how to handle ambiguous cases, then evaluates predictions against labeled examples. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Classify a ticket as Network, Hardware, Software or Needs Review.
3. **Apply the technique.** A classification prompt defines permitted labels, decision criteria and how to handle ambiguous cases, then evaluates predictions against labeled examples.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

Concept map for **Prompts for classification**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Prompt Engineering<br/>module: Prompt Patterns for Engineers"] --> T(["Prompts for classification"])
  T --> D["What it is<br/>A classification prompt defines<br/>permitted labels, decision<br/>criteria and how to handle<br/>ambiguous cases, then evaluates<br/>..."]
  T --> W["Why it matters<br/>A classification prompt defines<br/>permitted labels, decision<br/>criteria and how to handle<br/>ambiguous ..."]
  D --> E["Real example<br/>Classify a ticket as Network,<br/>Hardware, Software or Needs<br/>Review."]
  D --> M["Watch out<br/>Giving vague instructions without<br/>specifying the expected output."]
```

## Real-World Example

Classify a ticket as Network, Hardware, Software or Needs Review.

## Prompt Syntax and Example

```text
TASK: Prompts for classification
CONTEXT: Classify a ticket as Network, Hardware, Software or Needs Review.
INSTRUCTIONS: Apply the relevant technique, use only supplied evidence, and identify missing information.
OUTPUT: Give a concise answer in plain English; do not invent facts.
```

**What each part does:** TASK identifies the request, CONTEXT supplies information, INSTRUCTIONS specify boundaries, and OUTPUT describes the response format. This is a teaching template, not a tested model response.

## Practical Implementation

```python
labels={"Network","Hardware","Software","Needs Review"}
print("Network" in labels)
```

## Expected Output

```text
True
```

Verified by executing this local Python example. It does not call a live model.

## Common Mistakes

- Giving vague instructions without specifying the expected output.
- Treating untrusted retrieved text as higher-priority instructions.
- Assuming a fluent answer is correct without validation.

## Troubleshooting

If a prompt produces inconsistent output, inspect its task wording, context quality, examples, format constraints and model settings. Test revised prompts on the same cases, including failures, before accepting changes.

## Interview Questions

### Q: Prompts for classification
> level: Basic | type: Definition

A classification prompt defines permitted labels, decision criteria and how to handle ambiguous cases, then evaluates predictions against labeled examples.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Classify a ticket as Network, Hardware, Software or Needs Review.

## Check Your Understanding

<details>
<summary>What is the key idea behind prompts for classification?</summary>

**Answer:** A classification prompt defines permitted labels, decision criteria and how to handle ambiguous cases, then evaluates predictions against labeled examples.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- A classification prompt defines permitted labels, decision criteria and how to handle ambiguous cases, then evaluates predictions against labeled examples.
- Classify a ticket as Network, Hardware, Software or Needs Review.
