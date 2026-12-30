---
id: c01-t113
title: What is a Primary Key?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- database-foundations
- what-is-a-primary-key
objectives:
- Define what is a primary key in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t112
related:
- c01-t114
glossary:
- term: What is a Primary Key
  definition: A primary key is a column or set of columns that uniquely identifies each table row.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is a Primary Key?**

## Technical Definition

A primary key is a column or set of columns that uniquely identifies each table row.

## Detailed Explanation

The DBMS enforces uniqueness and non-null key values.

**Important distinction:** A primary key can be composite, not only one integer column.

## Simple Explanation

Think about this example: ticket_id uniquely identifies a ticket. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

ticket_id uniquely identifies a ticket. Understanding the mechanism helps explain why the system behaves this way: The DBMS enforces uniqueness and non-null key values.

## How It Works Internally

1. **Identify the system or input.** ticket_id uniquely identifies a ticket.
2. **Understand the mechanism.** The DBMS enforces uniqueness and non-null key values.
3. **Check the result and limitations.** A primary key can be composite, not only one integer column.

## Visual Explanation

Concept map for **What is a Primary Key?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Database Foundations"] --> T(["What is a Primary Key?"])
  T --> D["What it is<br/>A primary key is a column or set<br/>of columns that uniquely<br/>identifies each table row."]
  T --> W["Why it matters<br/>ticket_id uniquely identifies a<br/>ticket."]
  D --> E["Real example<br/>ticket_id uniquely identifies a<br/>ticket."]
  D --> M["Watch out<br/>A primary key can be composite,<br/>not only one integer column."]
```

## Real-World Example

ticket_id uniquely identifies a ticket.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is a Primary Key** | A primary key is a column or set of columns that uniquely identifies each table row. |
| **Important limitation or related concept** | A primary key can be composite, not only one integer column. |

## Common Mistakes

- A primary key can be composite, not only one integer column.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is a Primary Key?
> level: Basic | type: Definition | exp: Fresher

A primary key is a column or set of columns that uniquely identifies each table row.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

The DBMS enforces uniqueness and non-null key values.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

A primary key can be composite, not only one integer column. For example, ticket_id uniquely identifies a ticket.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: The DBMS enforces uniqueness and non-null key values.
3. Describe why this example is useful: ticket_id uniquely identifies a ticket.

## Summary

- A primary key is a column or set of columns that uniquely identifies each table row.
- A primary key can be composite, not only one integer column.
