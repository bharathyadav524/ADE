---
id: c01-t108
title: What is a Relational Database?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- database-foundations
- what-is-a-relational-database
objectives:
- Define what is a relational database in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t107
related:
- c01-t109
glossary:
- term: What is a Relational Database
  definition: A relational database stores data in tables with defined relationships and SQL-based querying.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is a Relational Database?**

## Technical Definition

A relational database stores data in tables with defined relationships and SQL-based querying.

## Detailed Explanation

Keys and constraints preserve relationships; joins combine matching rows.

**Important distinction:** Relational does not mean every relationship is physically stored as a pointer.

## Simple Explanation

Think about this example: Customers and Orders tables are linked by customer_id. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

Customers and Orders tables are linked by customer_id. Understanding the mechanism helps explain why the system behaves this way: Keys and constraints preserve relationships; joins combine matching rows.

## How It Works Internally

1. **Identify the system or input.** Customers and Orders tables are linked by customer_id.
2. **Understand the mechanism.** Keys and constraints preserve relationships; joins combine matching rows.
3. **Check the result and limitations.** Relational does not mean every relationship is physically stored as a pointer.

## Visual Explanation

This diagram shows how **What is a Relational Database?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph REL["Relational (SQL)"]
    T1["customers table<br/>id | name"] ---|"foreign key"| T2["orders table<br/>id | customer_id | amount"]
  end
  subgraph NOSQL["Non-relational (NoSQL)"]
    D1["Document<br/>{id, name, orders:[...]}"]
    KV["Key-value<br/>user:42 -> session"]
    G["Graph<br/>nodes + edges"]
  end
```

## Real-World Example

Customers and Orders tables are linked by customer_id.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is a Relational Database** | A relational database stores data in tables with defined relationships and SQL-based querying. |
| **Important limitation or related concept** | Relational does not mean every relationship is physically stored as a pointer. |

## Common Mistakes

- Relational does not mean every relationship is physically stored as a pointer.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is a Relational Database?
> level: Basic | type: Definition | exp: Fresher

A relational database stores data in tables with defined relationships and SQL-based querying.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

Keys and constraints preserve relationships; joins combine matching rows.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Relational does not mean every relationship is physically stored as a pointer. For example, Customers and Orders tables are linked by customer_id.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: Keys and constraints preserve relationships; joins combine matching rows.
3. Describe why this example is useful: Customers and Orders tables are linked by customer_id.

## Summary

- A relational database stores data in tables with defined relationships and SQL-based querying.
- Relational does not mean every relationship is physically stored as a pointer.
