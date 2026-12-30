---
id: c01-t116
title: What is a Query?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- database-foundations
- what-is-a-query
objectives:
- Define what is a query in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t115
related:
- c01-t117
glossary:
- term: What is a Query
  definition: A query is a request to retrieve or manipulate data in a database.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is a Query?**

## Technical Definition

A query is a request to retrieve or manipulate data in a database.

## Detailed Explanation

The DBMS parses, optimizes and executes the query against storage.

**Important distinction:** A query can modify data as well as read it.

## Simple Explanation

Think about this example: SELECT status, COUNT(*) FROM Tickets GROUP BY status summarizes tickets. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

SELECT status, COUNT(*) FROM Tickets GROUP BY status summarizes tickets. Understanding the mechanism helps explain why the system behaves this way: The DBMS parses, optimizes and executes the query against storage.

## How It Works Internally

1. **Identify the system or input.** SELECT status, COUNT(*) FROM Tickets GROUP BY status summarizes tickets.
2. **Understand the mechanism.** The DBMS parses, optimizes and executes the query against storage.
3. **Check the result and limitations.** A query can modify data as well as read it.

## Visual Explanation

Concept map for **What is a Query?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Database Foundations"] --> T(["What is a Query?"])
  T --> D["What it is<br/>A query is a request to retrieve<br/>or manipulate data in a database."]
  T --> W["Why it matters<br/>SELECT status, COUNT(*) FROM<br/>Tickets GROUP BY status summarizes<br/>tickets."]
  D --> E["Real example<br/>SELECT status, COUNT(*) FROM<br/>Tickets GROUP BY status summarizes<br/>tickets."]
  D --> M["Watch out<br/>A query can modify data as well as<br/>read it."]
```

## Real-World Example

SELECT status, COUNT(*) FROM Tickets GROUP BY status summarizes tickets.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is a Query** | A query is a request to retrieve or manipulate data in a database. |
| **Important limitation or related concept** | A query can modify data as well as read it. |

## Common Mistakes

- A query can modify data as well as read it.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is a Query?
> level: Basic | type: Definition | exp: Fresher

A query is a request to retrieve or manipulate data in a database.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

The DBMS parses, optimizes and executes the query against storage.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

A query can modify data as well as read it. For example, SELECT status, COUNT(*) FROM Tickets GROUP BY status summarizes tickets.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: The DBMS parses, optimizes and executes the query against storage.
3. Describe why this example is useful: SELECT status, COUNT(*) FROM Tickets GROUP BY status summarizes tickets.

## Summary

- A query is a request to retrieve or manipulate data in a database.
- A query can modify data as well as read it.
