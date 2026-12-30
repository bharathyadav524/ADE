---
id: c01-t127
title: What is a Repository?
status: review
sample: false
difficulty: Beginner
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- software-development-fundamentals
- what-is-a-repository
objectives:
- Define what is a repository in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t126
related:
- c01-t128
glossary:
- term: What is a Repository
  definition: A repository is the tracked project history and files managed by a version control system.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is a Repository?**

## Technical Definition

A repository is the tracked project history and files managed by a version control system.

## Detailed Explanation

Git stores objects, commits, branches and metadata in .git.

**Important distinction:** A folder of files without Git history is not yet a Git repository.

## Simple Explanation

Think about this example: A repo contains React code, content and workflow files. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A repo contains React code, content and workflow files. Understanding the mechanism helps explain why the system behaves this way: Git stores objects, commits, branches and metadata in .git.

## How It Works Internally

1. **Identify the system or input.** A repo contains React code, content and workflow files.
2. **Understand the mechanism.** Git stores objects, commits, branches and metadata in .git.
3. **Check the result and limitations.** A folder of files without Git history is not yet a Git repository.

## Visual Explanation

This diagram shows how **What is a Repository?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

A repo contains React code, content and workflow files.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is a Repository** | A repository is the tracked project history and files managed by a version control system. |
| **Important limitation or related concept** | A folder of files without Git history is not yet a Git repository. |

## Common Mistakes

- A folder of files without Git history is not yet a Git repository.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is a Repository?
> level: Basic | type: Definition | exp: Fresher

A repository is the tracked project history and files managed by a version control system.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

Git stores objects, commits, branches and metadata in .git.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

A folder of files without Git history is not yet a Git repository. For example, A repo contains React code, content and workflow files.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: Git stores objects, commits, branches and metadata in .git.
3. Describe why this example is useful: A repo contains React code, content and workflow files.

## Summary

- A repository is the tracked project history and files managed by a version control system.
- A folder of files without Git history is not yet a Git repository.
