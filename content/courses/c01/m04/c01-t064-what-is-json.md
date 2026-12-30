---
id: c01-t064
title: What is JSON?
status: review
sample: false
difficulty: Beginner
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- data-representation
- what-is-json
objectives:
- Define what is json in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t063
related:
- c01-t065
glossary:
- term: What is JSON
  definition: JSON is a text format for objects, arrays, strings, numbers, Booleans and null.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is JSON?**

## Technical Definition

JSON is a text format for objects, arrays, strings, numbers, Booleans and null.

## Detailed Explanation

A parser reads syntax into a tree of values; applications validate expected fields.

**Important distinction:** JSON is not a database and does not allow comments in standard JSON.

## Simple Explanation

Think about this example: An API returns {"id":1,"active":true}. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

An API returns {"id":1,"active":true}. Understanding the mechanism helps explain why the system behaves this way: A parser reads syntax into a tree of values; applications validate expected fields.

## How It Works Internally

1. **Identify the system or input.** An API returns {"id":1,"active":true}.
2. **Understand the mechanism.** A parser reads syntax into a tree of values; applications validate expected fields.
3. **Check the result and limitations.** JSON is not a database and does not allow comments in standard JSON.

## Visual Explanation

Concept map for **What is JSON?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Data Representation"] --> T(["What is JSON?"])
  T --> D["What it is<br/>JSON is a text format for objects,<br/>arrays, strings, numbers, Booleans<br/>and null."]
  T --> W["Why it matters<br/>An API returns<br/>'id':1,'active':true."]
  D --> E["Real example<br/>An API returns<br/>'id':1,'active':true."]
  D --> M["Watch out<br/>JSON is not a database and does<br/>not allow comments in standard<br/>JSON."]
```

## Real-World Example

An API returns {"id":1,"active":true}.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is JSON** | JSON is a text format for objects, arrays, strings, numbers, Booleans and null. |
| **Important limitation or related concept** | JSON is not a database and does not allow comments in standard JSON. |

## Common Mistakes

- JSON is not a database and does not allow comments in standard JSON.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is JSON?
> level: Basic | type: Definition | exp: Fresher

JSON is a text format for objects, arrays, strings, numbers, Booleans and null.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

A parser reads syntax into a tree of values; applications validate expected fields.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

JSON is not a database and does not allow comments in standard JSON. For example, An API returns {"id":1,"active":true}.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: A parser reads syntax into a tree of values; applications validate expected fields.
3. Describe why this example is useful: An API returns {"id":1,"active":true}.

## Summary

- JSON is a text format for objects, arrays, strings, numbers, Booleans and null.
- JSON is not a database and does not allow comments in standard JSON.
