---
id: c01-t129
title: What is a Branch?
status: review
sample: false
difficulty: Beginner
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- software-development-fundamentals
- what-is-a-branch
objectives:
- Define what is a branch in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t128
related:
- c01-t130
glossary:
- term: What is a Branch
  definition: A branch is a movable reference to a line of commits.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is a Branch?**

## Technical Definition

A branch is a movable reference to a line of commits.

## Detailed Explanation

New commits advance the branch reference without changing other branches.

**Important distinction:** Branches are lightweight references, not separate copies of every file.

## Simple Explanation

Think about this example: A developer creates feature/search before changing the search page. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A developer creates feature/search before changing the search page. Understanding the mechanism helps explain why the system behaves this way: New commits advance the branch reference without changing other branches.

## How It Works Internally

1. **Identify the system or input.** A developer creates feature/search before changing the search page.
2. **Understand the mechanism.** New commits advance the branch reference without changing other branches.
3. **Check the result and limitations.** Branches are lightweight references, not separate copies of every file.

## Visual Explanation

```mermaid
gitGraph
  commit
  branch feature
  checkout feature
  commit
  checkout main
  commit
  merge feature
```

## Real-World Example

A developer creates feature/search before changing the search page.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is a Branch** | A branch is a movable reference to a line of commits. |
| **Important limitation or related concept** | Branches are lightweight references, not separate copies of every file. |

## Common Mistakes

- Branches are lightweight references, not separate copies of every file.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is a Branch?
> level: Basic | type: Definition | exp: Fresher

A branch is a movable reference to a line of commits.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

New commits advance the branch reference without changing other branches.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Branches are lightweight references, not separate copies of every file. For example, A developer creates feature/search before changing the search page.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: New commits advance the branch reference without changing other branches.
3. Describe why this example is useful: A developer creates feature/search before changing the search page.

## Summary

- A branch is a movable reference to a line of commits.
- Branches are lightweight references, not separate copies of every file.
