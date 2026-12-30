---
id: c01-t118
title: What is an Index?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- database-foundations
- what-is-an-index
objectives:
- Define what is an index in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t117
related:
- c01-t119
glossary:
- term: What is an Index
  definition: A database index is an auxiliary structure that speeds up locating matching rows.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is an Index?**

## Technical Definition

A database index is an auxiliary structure that speeds up locating matching rows.

## Detailed Explanation

The engine navigates an index, often a B-tree, instead of scanning every row.

**Important distinction:** Indexes speed some reads but consume storage and add write overhead.

## Simple Explanation

Think about this example: An index on ticket_id helps find one ticket quickly. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

An index on ticket_id helps find one ticket quickly. Understanding the mechanism helps explain why the system behaves this way: The engine navigates an index, often a B-tree, instead of scanning every row.

## How It Works Internally

1. **Identify the system or input.** An index on ticket_id helps find one ticket quickly.
2. **Understand the mechanism.** The engine navigates an index, often a B-tree, instead of scanning every row.
3. **Check the result and limitations.** Indexes speed some reads but consume storage and add write overhead.

## Visual Explanation

Concept map for **What is an Index?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Database Foundations"] --> T(["What is an Index?"])
  T --> D["What it is<br/>A database index is an auxiliary<br/>structure that speeds up locating<br/>matching rows."]
  T --> W["Why it matters<br/>An index on ticket_id helps find<br/>one ticket quickly."]
  D --> E["Real example<br/>An index on ticket_id helps find<br/>one ticket quickly."]
  D --> M["Watch out<br/>Indexes speed some reads but<br/>consume storage and add write<br/>overhead."]
```

## Real-World Example

An index on ticket_id helps find one ticket quickly.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is an Index** | A database index is an auxiliary structure that speeds up locating matching rows. |
| **Important limitation or related concept** | Indexes speed some reads but consume storage and add write overhead. |

## Common Mistakes

- Indexes speed some reads but consume storage and add write overhead.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is an Index?
> level: Basic | type: Definition | exp: Fresher

A database index is an auxiliary structure that speeds up locating matching rows.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

The engine navigates an index, often a B-tree, instead of scanning every row.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Indexes speed some reads but consume storage and add write overhead. For example, An index on ticket_id helps find one ticket quickly.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: The engine navigates an index, often a B-tree, instead of scanning every row.
3. Describe why this example is useful: An index on ticket_id helps find one ticket quickly.

## Summary

- A database index is an auxiliary structure that speeds up locating matching rows.
- Indexes speed some reads but consume storage and add write overhead.
