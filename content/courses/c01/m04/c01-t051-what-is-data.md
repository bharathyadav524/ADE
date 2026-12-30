---
id: c01-t051
title: What is Data?
status: review
sample: false
difficulty: Beginner
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- data-representation
- what-is-data
objectives:
- Define what is data in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t050
related:
- c01-t052
glossary:
- term: What is Data
  definition: Data is recorded values, observations or symbols that can be processed.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is Data?**

## Technical Definition

Data is recorded values, observations or symbols that can be processed.

## Detailed Explanation

A system captures values, encodes them and stores them with context.

**Important distinction:** Raw data may lack the meaning needed for decisions.

## Simple Explanation

Think about this example: An event log stores timestamps, user IDs and actions. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

An event log stores timestamps, user IDs and actions. Understanding the mechanism helps explain why the system behaves this way: A system captures values, encodes them and stores them with context.

## How It Works Internally

1. **Identify the system or input.** An event log stores timestamps, user IDs and actions.
2. **Understand the mechanism.** A system captures values, encodes them and stores them with context.
3. **Check the result and limitations.** Raw data may lack the meaning needed for decisions.

## Visual Explanation

Concept map for **What is Data?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Data Representation"] --> T(["What is Data?"])
  T --> D["What it is<br/>Data is recorded values,<br/>observations or symbols that can<br/>be processed."]
  T --> W["Why it matters<br/>An event log stores timestamps,<br/>user IDs and actions."]
  D --> E["Real example<br/>An event log stores timestamps,<br/>user IDs and actions."]
  D --> M["Watch out<br/>Raw data may lack the meaning<br/>needed for decisions."]
```

## Real-World Example

An event log stores timestamps, user IDs and actions.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is Data** | Data is recorded values, observations or symbols that can be processed. |
| **Important limitation or related concept** | Raw data may lack the meaning needed for decisions. |

## Common Mistakes

- Raw data may lack the meaning needed for decisions.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is Data?
> level: Basic | type: Definition | exp: Fresher

Data is recorded values, observations or symbols that can be processed.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

A system captures values, encodes them and stores them with context.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Raw data may lack the meaning needed for decisions. For example, An event log stores timestamps, user IDs and actions.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: A system captures values, encodes them and stores them with context.
3. Describe why this example is useful: An event log stores timestamps, user IDs and actions.

## Summary

- Data is recorded values, observations or symbols that can be processed.
- Raw data may lack the meaning needed for decisions.
