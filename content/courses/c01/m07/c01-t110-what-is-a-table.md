---
id: c01-t110
title: What is a Table?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- database-foundations
- what-is-a-table
objectives:
- Define what is a table in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t109
related:
- c01-t111
glossary:
- term: What is a Table
  definition: A table is a named relation of rows sharing a set of columns.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is a Table?**

## Technical Definition

A table is a named relation of rows sharing a set of columns.

## Detailed Explanation

The DBMS stores rows in pages and uses metadata for column types and constraints.

**Important distinction:** Physical row order is not guaranteed without ORDER BY.

## Simple Explanation

Think about this example: A Tickets table contains ticket_id, title and status. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A Tickets table contains ticket_id, title and status. Understanding the mechanism helps explain why the system behaves this way: The DBMS stores rows in pages and uses metadata for column types and constraints.

## How It Works Internally

1. **Identify the system or input.** A Tickets table contains ticket_id, title and status.
2. **Understand the mechanism.** The DBMS stores rows in pages and uses metadata for column types and constraints.
3. **Check the result and limitations.** Physical row order is not guaranteed without ORDER BY.

## Visual Explanation

Concept map for **What is a Table?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Database Foundations"] --> T(["What is a Table?"])
  T --> D["What it is<br/>A table is a named relation of<br/>rows sharing a set of columns."]
  T --> W["Why it matters<br/>A Tickets table contains<br/>ticket_id, title and status."]
  D --> E["Real example<br/>A Tickets table contains<br/>ticket_id, title and status."]
  D --> M["Watch out<br/>Physical row order is not<br/>guaranteed without ORDER BY."]
```

## Real-World Example

A Tickets table contains ticket_id, title and status.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is a Table** | A table is a named relation of rows sharing a set of columns. |
| **Important limitation or related concept** | Physical row order is not guaranteed without ORDER BY. |

## Common Mistakes

- Physical row order is not guaranteed without ORDER BY.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is a Table?
> level: Basic | type: Definition | exp: Fresher

A table is a named relation of rows sharing a set of columns.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

The DBMS stores rows in pages and uses metadata for column types and constraints.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Physical row order is not guaranteed without ORDER BY. For example, A Tickets table contains ticket_id, title and status.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: The DBMS stores rows in pages and uses metadata for column types and constraints.
3. Describe why this example is useful: A Tickets table contains ticket_id, title and status.

## Summary

- A table is a named relation of rows sharing a set of columns.
- Physical row order is not guaranteed without ORDER BY.
