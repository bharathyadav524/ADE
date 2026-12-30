---
id: c01-t125
title: What is Git?
status: review
sample: false
difficulty: Beginner
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- software-development-fundamentals
- what-is-git
objectives:
- Define what is git in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t124
related:
- c01-t126
glossary:
- term: What is Git
  definition: Git is a distributed version control system that records project snapshots as commits.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is Git?**

## Technical Definition

Git is a distributed version control system that records project snapshots as commits.

## Detailed Explanation

Git tracks content objects and references locally; remote hosting is optional.

**Important distinction:** Git and GitHub are different products.

## Simple Explanation

Think about this example: A team branches, edits code and merges approved changes. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A team branches, edits code and merges approved changes. Understanding the mechanism helps explain why the system behaves this way: Git tracks content objects and references locally; remote hosting is optional.

## How It Works Internally

1. **Identify the system or input.** A team branches, edits code and merges approved changes.
2. **Understand the mechanism.** Git tracks content objects and references locally; remote hosting is optional.
3. **Check the result and limitations.** Git and GitHub are different products.

## Visual Explanation

This diagram shows how **What is Git?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
gitGraph
  commit id: "init"
  commit id: "add loader"
  branch feature
  checkout feature
  commit id: "add tests"
  commit id: "fix bug"
  checkout main
  merge feature id: "PR merged"
  commit id: "release v1.0"
```

## Real-World Example

A team branches, edits code and merges approved changes.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is Git** | Git is a distributed version control system that records project snapshots as commits. |
| **Important limitation or related concept** | Git and GitHub are different products. |

## Common Mistakes

- Git and GitHub are different products.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is Git?
> level: Basic | type: Definition | exp: Fresher

Git is a distributed version control system that records project snapshots as commits.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

Git tracks content objects and references locally; remote hosting is optional.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Git and GitHub are different products. For example, A team branches, edits code and merges approved changes.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: Git tracks content objects and references locally; remote hosting is optional.
3. Describe why this example is useful: A team branches, edits code and merges approved changes.

## Summary

- Git is a distributed version control system that records project snapshots as commits.
- Git and GitHub are different products.
