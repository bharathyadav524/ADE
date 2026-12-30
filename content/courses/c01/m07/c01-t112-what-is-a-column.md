---
id: c01-t112
title: What is a Column?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- database-foundations
- what-is-a-column
objectives:
- Define what is a column in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t111
related:
- c01-t113
glossary:
- term: What is a Column
  definition: A column is a named attribute with a defined data type in a table.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is a Column?**

## Technical Definition

A column is a named attribute with a defined data type in a table.

## Detailed Explanation

The schema constrains stored values and guides query evaluation.

**Important distinction:** A column name is not the same as its data type.

## Simple Explanation

Think about this example: priority is a VARCHAR or numeric field in Tickets. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

priority is a VARCHAR or numeric field in Tickets. Understanding the mechanism helps explain why the system behaves this way: The schema constrains stored values and guides query evaluation.

## How It Works Internally

1. **Identify the system or input.** priority is a VARCHAR or numeric field in Tickets.
2. **Understand the mechanism.** The schema constrains stored values and guides query evaluation.
3. **Check the result and limitations.** A column name is not the same as its data type.

## Visual Explanation

Concept map for **What is a Column?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Database Foundations"] --> T(["What is a Column?"])
  T --> D["What it is<br/>A column is a named attribute with<br/>a defined data type in a table."]
  T --> W["Why it matters<br/>priority is a VARCHAR or numeric<br/>field in Tickets."]
  D --> E["Real example<br/>priority is a VARCHAR or numeric<br/>field in Tickets."]
  D --> M["Watch out<br/>A column name is not the same as<br/>its data type."]
```

## Real-World Example

priority is a VARCHAR or numeric field in Tickets.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is a Column** | A column is a named attribute with a defined data type in a table. |
| **Important limitation or related concept** | A column name is not the same as its data type. |

## Common Mistakes

- A column name is not the same as its data type.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is a Column?
> level: Basic | type: Definition | exp: Fresher

A column is a named attribute with a defined data type in a table.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

The schema constrains stored values and guides query evaluation.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

A column name is not the same as its data type. For example, priority is a VARCHAR or numeric field in Tickets.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: The schema constrains stored values and guides query evaluation.
3. Describe why this example is useful: priority is a VARCHAR or numeric field in Tickets.

## Summary

- A column is a named attribute with a defined data type in a table.
- A column name is not the same as its data type.
