---
id: c01-t114
title: What is a Foreign Key?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- database-foundations
- what-is-a-foreign-key
objectives:
- Define what is a foreign key in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t113
related:
- c01-t115
glossary:
- term: What is a Foreign Key
  definition: A foreign key is a constraint linking values in one table to candidate key values in another.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is a Foreign Key?**

## Technical Definition

A foreign key is a constraint linking values in one table to candidate key values in another.

## Detailed Explanation

The DBMS checks referential integrity when relevant rows change.

**Important distinction:** A foreign key is not automatically an index in every DBMS.

## Simple Explanation

Think about this example: Orders.customer_id references Customers.customer_id. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

Orders.customer_id references Customers.customer_id. Understanding the mechanism helps explain why the system behaves this way: The DBMS checks referential integrity when relevant rows change.

## How It Works Internally

1. **Identify the system or input.** Orders.customer_id references Customers.customer_id.
2. **Understand the mechanism.** The DBMS checks referential integrity when relevant rows change.
3. **Check the result and limitations.** A foreign key is not automatically an index in every DBMS.

## Visual Explanation

Concept map for **What is a Foreign Key?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Database Foundations"] --> T(["What is a Foreign Key?"])
  T --> D["What it is<br/>A foreign key is a constraint<br/>linking values in one table to<br/>candidate key values in another."]
  T --> W["Why it matters<br/>Orders.customer_id references<br/>Customers.customer_id."]
  D --> E["Real example<br/>Orders.customer_id references<br/>Customers.customer_id."]
  D --> M["Watch out<br/>A foreign key is not automatically<br/>an index in every DBMS."]
```

## Real-World Example

Orders.customer_id references Customers.customer_id.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is a Foreign Key** | A foreign key is a constraint linking values in one table to candidate key values in another. |
| **Important limitation or related concept** | A foreign key is not automatically an index in every DBMS. |

## Common Mistakes

- A foreign key is not automatically an index in every DBMS.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is a Foreign Key?
> level: Basic | type: Definition | exp: Fresher

A foreign key is a constraint linking values in one table to candidate key values in another.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

The DBMS checks referential integrity when relevant rows change.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

A foreign key is not automatically an index in every DBMS. For example, Orders.customer_id references Customers.customer_id.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: The DBMS checks referential integrity when relevant rows change.
3. Describe why this example is useful: Orders.customer_id references Customers.customer_id.

## Summary

- A foreign key is a constraint linking values in one table to candidate key values in another.
- A foreign key is not automatically an index in every DBMS.
