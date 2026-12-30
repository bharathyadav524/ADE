---
id: c01-t128
title: What is a Commit?
status: review
sample: false
difficulty: Beginner
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- software-development-fundamentals
- what-is-a-commit
objectives:
- Define what is a commit in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t127
related:
- c01-t129
glossary:
- term: What is a Commit
  definition: A commit is a recorded snapshot of tracked changes with metadata and parent references.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is a Commit?**

## Technical Definition

A commit is a recorded snapshot of tracked changes with metadata and parent references.

## Detailed Explanation

Git hashes tree and commit objects, making history content-addressed.

**Important distinction:** A commit does not automatically publish code to GitHub.

## Simple Explanation

Think about this example: A commit adds a new lesson and fixes navigation. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A commit adds a new lesson and fixes navigation. Understanding the mechanism helps explain why the system behaves this way: Git hashes tree and commit objects, making history content-addressed.

## How It Works Internally

1. **Identify the system or input.** A commit adds a new lesson and fixes navigation.
2. **Understand the mechanism.** Git hashes tree and commit objects, making history content-addressed.
3. **Check the result and limitations.** A commit does not automatically publish code to GitHub.

## Visual Explanation

Concept map for **What is a Commit?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Software Development Fundamentals"] --> T(["What is a Commit?"])
  T --> D["What it is<br/>A commit is a recorded snapshot of<br/>tracked changes with metadata and<br/>parent references."]
  T --> W["Why it matters<br/>A commit adds a new lesson and<br/>fixes navigation."]
  D --> E["Real example<br/>A commit adds a new lesson and<br/>fixes navigation."]
  D --> M["Watch out<br/>A commit does not automatically<br/>publish code to GitHub."]
```

## Real-World Example

A commit adds a new lesson and fixes navigation.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is a Commit** | A commit is a recorded snapshot of tracked changes with metadata and parent references. |
| **Important limitation or related concept** | A commit does not automatically publish code to GitHub. |

## Common Mistakes

- A commit does not automatically publish code to GitHub.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is a Commit?
> level: Basic | type: Definition | exp: Fresher

A commit is a recorded snapshot of tracked changes with metadata and parent references.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

Git hashes tree and commit objects, making history content-addressed.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

A commit does not automatically publish code to GitHub. For example, A commit adds a new lesson and fixes navigation.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: Git hashes tree and commit objects, making history content-addressed.
3. Describe why this example is useful: A commit adds a new lesson and fixes navigation.

## Summary

- A commit is a recorded snapshot of tracked changes with metadata and parent references.
- A commit does not automatically publish code to GitHub.
