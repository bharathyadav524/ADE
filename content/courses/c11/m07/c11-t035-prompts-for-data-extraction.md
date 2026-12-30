---
id: c11-t035
title: "Prompts for data extraction"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [prompt-engineering, prompts-for-data-extraction]
objectives:
  - Explain the technique in a short interview definition.
  - Apply a practical prompt pattern and evaluate the result.
prerequisites: [c11-t034]
related: [c11-t036]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting independent review.
---

## Interview Question

**Prompts for data extraction**

## Short Interview Definition

A data-extraction prompt identifies source text, target fields, types, allowed nulls and output schema, with validation against the original evidence.

## Technical Definition

A data-extraction prompt identifies source text, target fields, types, allowed nulls and output schema, with validation against the original evidence.

## Detailed Explanation

A data-extraction prompt identifies source text, target fields, types, allowed nulls and output schema, with validation against the original evidence.

**Worked situation:** Extract incident_id, severity and service from a ticket into JSON.

## Simple Explanation

Think of writing clear instructions for a colleague. A good prompt makes the task, evidence and expected answer clear. This technique addresses the following situation: Extract incident_id, severity and service from a ticket into JSON.

## Why It Matters

A data-extraction prompt identifies source text, target fields, types, allowed nulls and output schema, with validation against the original evidence. Clear prompts reduce ambiguity, but actual quality must be checked against examples and requirements.

## How It Works Internally

1. **Define the goal.** Identify the requested output and success criteria.
2. **Supply trusted context.** Extract incident_id, severity and service from a ticket into JSON.
3. **Apply the technique.** A data-extraction prompt identifies source text, target fields, types, allowed nulls and output schema, with validation against the original evidence.
4. **Evaluate the result.** Check accuracy, format, missing evidence and unsafe tool actions.

## Visual Explanation

Concept map for **Prompts for data extraction**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Prompt Engineering<br/>module: Prompt Patterns for Engineers"] --> T(["Prompts for data extraction"])
  T --> D["What it is<br/>A data-extraction prompt<br/>identifies source text, target<br/>fields, types, allowed nulls and<br/>output schema, with validation ..."]
  T --> W["Why it matters<br/>A data-extraction prompt<br/>identifies source text, target<br/>fields, types, allowed nulls and<br/>output ..."]
  D --> E["Real example<br/>Extract incident_id, severity and<br/>service from a ticket into JSON."]
  D --> M["Watch out<br/>Giving vague instructions without<br/>specifying the expected output."]
```

## Real-World Example

Extract incident_id, severity and service from a ticket into JSON.

## Prompt Syntax and Example

```text
TASK: Prompts for data extraction
CONTEXT: Extract incident_id, severity and service from a ticket into JSON.
INSTRUCTIONS: Apply the relevant technique, use only supplied evidence, and identify missing information.
OUTPUT: Give a concise answer in plain English; do not invent facts.
```

**What each part does:** TASK identifies the request, CONTEXT supplies information, INSTRUCTIONS specify boundaries, and OUTPUT describes the response format. This is a teaching template, not a tested model response.

## Practical Implementation

```python
import json
record={"incident_id":"INC-42","severity":"High"}
print(json.dumps(record,sort_keys=True))
```

## Expected Output

```text
{"incident_id": "INC-42", "severity": "High"}
```

Verified by executing this local Python example. It does not call a live model.

## Common Mistakes

- Giving vague instructions without specifying the expected output.
- Treating untrusted retrieved text as higher-priority instructions.
- Assuming a fluent answer is correct without validation.

## Troubleshooting

If a prompt produces inconsistent output, inspect its task wording, context quality, examples, format constraints and model settings. Test revised prompts on the same cases, including failures, before accepting changes.

## Interview Questions

### Q: Prompts for data extraction
> level: Basic | type: Definition

A data-extraction prompt identifies source text, target fields, types, allowed nulls and output schema, with validation against the original evidence.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Extract incident_id, severity and service from a ticket into JSON.

## Check Your Understanding

<details>
<summary>What is the key idea behind prompts for data extraction?</summary>

**Answer:** A data-extraction prompt identifies source text, target fields, types, allowed nulls and output schema, with validation against the original evidence.

</details>

## Practice

1. Rewrite the prompt pattern for an IT support ticket.
2. Test an ambiguous input and identify what is missing.
3. Define a measurable check for the expected output.

## Summary

- A data-extraction prompt identifies source text, target fields, types, allowed nulls and output schema, with validation against the original evidence.
- Extract incident_id, severity and service from a ticket into JSON.
