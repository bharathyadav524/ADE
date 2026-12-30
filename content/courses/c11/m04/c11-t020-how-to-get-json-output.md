---
id: c11-t020
title: "How to get JSON output?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, how-to-get-json-output]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t019]
related: [c11-t021]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**How to get JSON output?**

## Short Interview Definition

JSON prompting requests output using JavaScript Object Notation, but reliable structured output requires parsing and preferably schema-constrained generation or validation.

## Technical Definition

JSON prompting requests output using JavaScript Object Notation, but reliable structured output requires parsing and preferably schema-constrained generation or validation.

## Detailed Explanation

JSON prompting requests output using JavaScript Object Notation, but reliable structured output requires parsing and preferably schema-constrained generation or validation.

**Worked situation:** Return {"category":"Network","priority":"High"} for a ticket.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Return {"category":"Network","priority":"High"} for a ticket.

## Why It Matters

JSON prompting requests output using JavaScript Object Notation, but reliable structured output requires parsing and preferably schema-constrained generation or validation. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Return {"category":"Network","priority":"High"} for a ticket.
3. **Apply the technique.** JSON prompting requests output using JavaScript Object Notation, but reliable structured output requires parsing and preferably schema-constrained generation or validation.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

Concept map for **How to get JSON output?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Prompt Engineering<br/>module: Structured Outputs"] --> T(["How to get JSON output?"])
  T --> D["What it is<br/>JSON prompting requests output<br/>using JavaScript Object Notation,<br/>but reliable structured output<br/>requires parsing and ..."]
  T --> W["Why it matters<br/>JSON prompting requests output<br/>using JavaScript Object Notation,<br/>but reliable structured output ..."]
  D --> E["Real example<br/>Return<br/>'category':'Network','priority':'High'<br/>for a ticket."]
  D --> M["Watch out<br/>Giving vague instructions without<br/>specifying the expected output."]
```

## Real-World Example

Return {"category":"Network","priority":"High"} for a ticket.

## Prompt Syntax and Example

```text
TASK: How to get JSON output?
CONTEXT: Return {"category":"Network","priority":"High"} for a ticket.
INSTRUCTIONS: Apply the relevant technique, use only supplied evidence, and identify missing information.
OUTPUT: Give a concise answer in plain English; do not invent facts.
```

**What each part does:** TASK identifies the request, CONTEXT supplies information, INSTRUCTIONS specify boundaries, and OUTPUT describes the response format. This is a teaching template, not a tested model response.

## Practical Implementation

```python
import json
s=json.dumps({"category":"Network","priority":"High"})
print(json.loads(s)["category"])
```

## Expected Output

```text
Network
```

Verified by executing this local Python example. It does not call a live model.

## Common Mistakes

- Giving vague instructions without specifying the expected output.
- Treating untrusted retrieved text as higher-priority instructions.
- Assuming a fluent answer is correct without validation.

## Troubleshooting

If a prompt produces inconsistent output, inspect its task wording, context quality, examples, format constraints and model settings. Test revised prompts on the same cases, including failures, before accepting changes.

## Interview Questions

### Q: How to get JSON output?
> level: Basic | type: Definition

JSON prompting requests output using JavaScript Object Notation, but reliable structured output requires parsing and preferably schema-constrained generation or validation.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Return {"category":"Network","priority":"High"} for a ticket.

## Check Your Understanding

<details>
<summary>What is the key idea behind how to get json output?</summary>

**Answer:** JSON prompting requests output using JavaScript Object Notation, but reliable structured output requires parsing and preferably schema-constrained generation or validation.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- JSON prompting requests output using JavaScript Object Notation, but reliable structured output requires parsing and preferably schema-constrained generation or validation.
- Return {"category":"Network","priority":"High"} for a ticket.
