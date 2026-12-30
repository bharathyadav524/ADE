---
id: c11-t023
title: "How to handle malformed outputs?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, how-to-handle-malformed-outputs]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t022]
related: [c11-t024]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**How to handle malformed outputs?**

## Short Interview Definition

Malformed output handling detects invalid structure or content, records a safe error and optionally retries with bounded correction instructions.

## Technical Definition

Malformed output handling detects invalid structure or content, records a safe error and optionally retries with bounded correction instructions.

## Detailed Explanation

Malformed output handling detects invalid structure or content, records a safe error and optionally retries with bounded correction instructions.

**Worked situation:** If JSON parsing fails, reject the response or request a corrected JSON object.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: If JSON parsing fails, reject the response or request a corrected JSON object.

## Why It Matters

Malformed output handling detects invalid structure or content, records a safe error and optionally retries with bounded correction instructions. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** If JSON parsing fails, reject the response or request a corrected JSON object.
3. **Apply the technique.** Malformed output handling detects invalid structure or content, records a safe error and optionally retries with bounded correction instructions.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

Concept map for **How to handle malformed outputs?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Prompt Engineering<br/>module: Structured Outputs"] --> T(["How to handle malformed<br/>outputs?"])
  T --> D["What it is<br/>Malformed output handling detects<br/>invalid structure or content,<br/>records a safe error and<br/>optionally retries with ..."]
  T --> W["Why it matters<br/>Malformed output handling detects<br/>invalid structure or content,<br/>records a safe error and<br/>optionally ..."]
  D --> E["Real example<br/>If JSON parsing fails, reject the<br/>response or request a corrected<br/>JSON object."]
  D --> M["Watch out<br/>Giving vague instructions without<br/>specifying the expected output."]
```

## Real-World Example

If JSON parsing fails, reject the response or request a corrected JSON object.

## Prompt Syntax and Example

```text
TASK: How to handle malformed outputs?
CONTEXT: If JSON parsing fails, reject the response or request a corrected JSON object.
INSTRUCTIONS: Apply the relevant technique, use only supplied evidence, and identify missing information.
OUTPUT: Give a concise answer in plain English; do not invent facts.
```

**What each part does:** TASK identifies the request, CONTEXT supplies information, INSTRUCTIONS specify boundaries, and OUTPUT describes the response format. This is a teaching template, not a tested model response.

## Practical Implementation

```python
import json
try:
    json.loads("{bad}")
except json.JSONDecodeError:
    print("invalid JSON")
```

## Expected Output

```text
invalid JSON
```

Verified by executing this local Python example. It does not call a live model.

## Common Mistakes

- Giving vague instructions without specifying the expected output.
- Treating untrusted retrieved text as higher-priority instructions.
- Assuming a fluent answer is correct without validation.

## Troubleshooting

If a prompt produces inconsistent output, inspect its task wording, context quality, examples, format constraints and model settings. Test revised prompts on the same cases, including failures, before accepting changes.

## Interview Questions

### Q: How to handle malformed outputs?
> level: Basic | type: Definition

Malformed output handling detects invalid structure or content, records a safe error and optionally retries with bounded correction instructions.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

If JSON parsing fails, reject the response or request a corrected JSON object.

## Check Your Understanding

<details>
<summary>What is the key idea behind how to handle malformed outputs?</summary>

**Answer:** Malformed output handling detects invalid structure or content, records a safe error and optionally retries with bounded correction instructions.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- Malformed output handling detects invalid structure or content, records a safe error and optionally retries with bounded correction instructions.
- If JSON parsing fails, reject the response or request a corrected JSON object.
