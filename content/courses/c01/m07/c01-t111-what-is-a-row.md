---
id: c01-t111
title: What is a Row?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- database-foundations
- what-is-a-row
objectives:
- Define what is a row in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t110
related:
- c01-t112
glossary:
- term: What is a Row
  definition: A row is one record or tuple in a relational table.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is a Row?**

## Technical Definition

A row is one record or tuple in a relational table.

## Detailed Explanation

Each column in the row contains a value or NULL under schema rules.

**Important distinction:** A row is not necessarily a unique business entity unless keys enforce uniqueness.

## Simple Explanation

Think about this example: One ticket row has ID 101 and status Open. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

One ticket row has ID 101 and status Open. Understanding the mechanism helps explain why the system behaves this way: Each column in the row contains a value or NULL under schema rules.

## How It Works Internally

1. **Identify the system or input.** One ticket row has ID 101 and status Open.
2. **Understand the mechanism.** Each column in the row contains a value or NULL under schema rules.
3. **Check the result and limitations.** A row is not necessarily a unique business entity unless keys enforce uniqueness.

## Visual Explanation

Concept map for **What is a Row?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Database Foundations"] --> T(["What is a Row?"])
  T --> D["What it is<br/>A row is one record or tuple in a<br/>relational table."]
  T --> W["Why it matters<br/>One ticket row has ID 101 and<br/>status Open."]
  D --> E["Real example<br/>One ticket row has ID 101 and<br/>status Open."]
  D --> M["Watch out<br/>A row is not necessarily a unique<br/>business entity unless keys<br/>enforce uniqueness."]
```

## Real-World Example

One ticket row has ID 101 and status Open.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is a Row** | A row is one record or tuple in a relational table. |
| **Important limitation or related concept** | A row is not necessarily a unique business entity unless keys enforce uniqueness. |

## Common Mistakes

- A row is not necessarily a unique business entity unless keys enforce uniqueness.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is a Row?
> level: Basic | type: Definition | exp: Fresher

A row is one record or tuple in a relational table.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

Each column in the row contains a value or NULL under schema rules.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

A row is not necessarily a unique business entity unless keys enforce uniqueness. For example, One ticket row has ID 101 and status Open.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: Each column in the row contains a value or NULL under schema rules.
3. Describe why this example is useful: One ticket row has ID 101 and status Open.

## Summary

- A row is one record or tuple in a relational table.
- A row is not necessarily a unique business entity unless keys enforce uniqueness.
