---
id: c01-t119
title: What is a Database Transaction?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- database-foundations
- what-is-a-database-transaction
objectives:
- Define what is a database transaction in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t118
related:
- c01-t120
glossary:
- term: What is a Database Transaction
  definition: A database transaction groups operations into a logical unit with atomicity and consistency guarantees.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is a Database Transaction?**

## Technical Definition

A database transaction groups operations into a logical unit with atomicity and consistency guarantees.

## Detailed Explanation

BEGIN starts work; COMMIT makes it durable; ROLLBACK discards uncommitted changes.

**Important distinction:** ACID guarantees vary by isolation level and storage engine.

## Simple Explanation

Think about this example: A bank transfer debits one account and credits another together. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A bank transfer debits one account and credits another together. Understanding the mechanism helps explain why the system behaves this way: BEGIN starts work; COMMIT makes it durable; ROLLBACK discards uncommitted changes.

## How It Works Internally

1. **Identify the system or input.** A bank transfer debits one account and credits another together.
2. **Understand the mechanism.** BEGIN starts work; COMMIT makes it durable; ROLLBACK discards uncommitted changes.
3. **Check the result and limitations.** ACID guarantees vary by isolation level and storage engine.

## Visual Explanation

```mermaid
flowchart TB
  A[BEGIN] --> B[Debit account] --> C[Credit account]
  C --> D{All operations valid?}
  D -- Yes --> E[COMMIT]
  D -- No --> F[ROLLBACK]
```

## Real-World Example

A bank transfer debits one account and credits another together.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is a Database Transaction** | A database transaction groups operations into a logical unit with atomicity and consistency guarantees. |
| **Important limitation or related concept** | ACID guarantees vary by isolation level and storage engine. |

## Common Mistakes

- ACID guarantees vary by isolation level and storage engine.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is a Database Transaction?
> level: Basic | type: Definition | exp: Fresher

A database transaction groups operations into a logical unit with atomicity and consistency guarantees.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

BEGIN starts work; COMMIT makes it durable; ROLLBACK discards uncommitted changes.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

ACID guarantees vary by isolation level and storage engine. For example, A bank transfer debits one account and credits another together.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: BEGIN starts work; COMMIT makes it durable; ROLLBACK discards uncommitted changes.
3. Describe why this example is useful: A bank transfer debits one account and credits another together.

## Summary

- A database transaction groups operations into a logical unit with atomicity and consistency guarantees.
- ACID guarantees vary by isolation level and storage engine.
