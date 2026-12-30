---
id: c11-t021
title: "What are schemas in prompts?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, what-are-schemas-in-prompts]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t020]
related: [c11-t022]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**What are schemas in prompts?**

## Short Interview Definition

A schema defines the required structure, field names, types and constraints for generated data, enabling machine-readable validation.

## Technical Definition

A schema defines the required structure, field names, types and constraints for generated data, enabling machine-readable validation.

## Detailed Explanation

A schema defines the required structure, field names, types and constraints for generated data, enabling machine-readable validation.

**Worked situation:** Require incident_id as a string and priority as one of High, Medium or Low.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Require incident_id as a string and priority as one of High, Medium or Low.

## Why It Matters

A schema defines the required structure, field names, types and constraints for generated data, enabling machine-readable validation. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Require incident_id as a string and priority as one of High, Medium or Low.
3. **Apply the technique.** A schema defines the required structure, field names, types and constraints for generated data, enabling machine-readable validation.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

Concept map for **What are schemas in prompts?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Prompt Engineering<br/>module: Structured Outputs"] --> T(["What are schemas in prompts?"])
  T --> D["What it is<br/>A schema defines the required<br/>structure, field names, types and<br/>constraints for generated data,<br/>enabling ..."]
  T --> W["Why it matters<br/>A schema defines the required<br/>structure, field names, types and<br/>constraints for generated data ..."]
  D --> E["Real example<br/>Require incident_id as a string<br/>and priority as one of High,<br/>Medium or Low."]
  D --> M["Watch out<br/>Giving vague instructions without<br/>specifying the expected output."]
```

## Real-World Example

Require incident_id as a string and priority as one of High, Medium or Low.

## Prompt Syntax and Example

```text
TASK: What are schemas in prompts?
CONTEXT: Require incident_id as a string and priority as one of High, Medium or Low.
INSTRUCTIONS: Apply the relevant technique, use only supplied evidence, and identify missing information.
OUTPUT: Give a concise answer in plain English; do not invent facts.
```

**What each part does:** TASK identifies the request, CONTEXT supplies information, INSTRUCTIONS specify boundaries, and OUTPUT describes the response format. This is a teaching template, not a tested model response.

## Practical Implementation

```python
import json
obj=json.loads('{"incident_id":"INC-42","priority":"High"}')
assert isinstance(obj["incident_id"],str)
assert obj["priority"] in {"High","Medium","Low"}
print("valid")
```

## Expected Output

```text
valid
```

Verified by executing this local Python example. It does not call a live model.

## Common Mistakes

- Giving vague instructions without specifying the expected output.
- Treating untrusted retrieved text as higher-priority instructions.
- Assuming a fluent answer is correct without validation.

## Troubleshooting

If a prompt produces inconsistent output, inspect its task wording, context quality, examples, format constraints and model settings. Test revised prompts on the same cases, including failures, before accepting changes.

## Interview Questions

### Q: What are schemas in prompts?
> level: Basic | type: Definition

A schema defines the required structure, field names, types and constraints for generated data, enabling machine-readable validation.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Require incident_id as a string and priority as one of High, Medium or Low.

## Check Your Understanding

<details>
<summary>What is the key idea behind what are schemas in prompts?</summary>

**Answer:** A schema defines the required structure, field names, types and constraints for generated data, enabling machine-readable validation.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- A schema defines the required structure, field names, types and constraints for generated data, enabling machine-readable validation.
- Require incident_id as a string and priority as one of High, Medium or Low.
