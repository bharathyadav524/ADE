---
id: c01-t026
title: "What are File Permissions?"
status: published
sample: false
difficulty: Beginner
version: 1.0.0
updated: 2026-12-09
tags: [computer-science, operating-systems, what-are-file-permissions]
objectives:
  - Explain the concept accurately in an interview.
  - Describe the mechanism and a real example.
prerequisites: [c01-t025]
related: [c01-t027]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Topic-specific rewrite with technical definition and operating-system example.
---

## Interview Question

**What are File Permissions?**

## Technical Definition

File permissions are access-control rules that determine which identities may read, write, execute or otherwise manipulate files and directories.

## Detailed Explanation

When a process opens a file, the OS evaluates the process identity against file ownership, permission bits or access-control lists. Directory permissions also govern traversal and creation, so file permissions alone may not grant access.

The important distinction is that the operating system coordinates shared resources and enforces protection boundaries. Read permission on a file differs from execute or traversal permission on its parent directory.

## Simple Explanation

Imagine the computer running several applications at once. The operating system provides the services that let those applications work without each application having to manage hardware directly. **A service account can read a log directory but cannot edit protected system configuration files.**

## Why It Matters

Understanding this topic helps diagnose resource conflicts, application failures and performance problems. When a process opens a file, the OS evaluates the process identity against file ownership, permission bits or access-control lists. Directory permissions also govern traversal and creation, so file permissions alone may not grant access.

## How It Works Internally

1. **Request or event.** A service account can read a log directory but cannot edit protected system configuration files.
2. **OS mechanism.** When a process opens a file, the OS evaluates the process identity against file ownership, permission bits or access-control lists. Directory permissions also govern traversal and creation, so file permissions alone may not grant access.
3. **Result.** The requested operation proceeds only if the operating system and the relevant resources can support it.
4. **Boundary to remember.** Read permission on a file differs from execute or traversal permission on its parent directory.

## Visual Explanation

Concept map for **What are File Permissions?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Operating System Fundamentals"] --> T(["What are File Permissions?"])
  T --> D["What it is<br/>File permissions are<br/>access-control rules that<br/>determine which identities may<br/>read, write, execute or otherwise<br/>..."]
  T --> W["Why it matters<br/>Understanding this topic helps<br/>diagnose resource conflicts,<br/>application failures and<br/>performance ..."]
  D --> E["Real example<br/>A service account can read a log<br/>directory but cannot edit<br/>protected system configuration<br/>files."]
  D --> M["Watch out<br/>Read permission on a file differs<br/>from execute or traversal<br/>permission on its parent<br/>directory."]
```

## Real-World Example

A service account can read a log directory but cannot edit protected system configuration files.

## Comparisons

| Related idea | Key distinction |
|---|---|
| **What are File Permissions** | File permissions are access-control rules that determine which identities may read, write, execute or otherwise manipulate files and directories. |
| **Common misconception** | Read permission on a file differs from execute or traversal permission on its parent directory. |

## Common Mistakes

- Read permission on a file differs from execute or traversal permission on its parent directory.
- Confusing a visible interface with the underlying resource or mechanism. Identify the kernel, process, memory, storage or driver that actually performs the operation.

## Troubleshooting

If the example fails, first identify the operation and its error message. Check the relevant process state, permissions and resource availability. Reproduce the failure, examine operating-system logs or diagnostics, then verify one suspected cause at a time.

## Interview Questions

### Q: What are File Permissions?
> level: Basic | type: Definition | exp: Fresher

File permissions are access-control rules that determine which identities may read, write, execute or otherwise manipulate files and directories.

### Q: How does this work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

When a process opens a file, the OS evaluates the process identity against file ownership, permission bits or access-control lists. Directory permissions also govern traversal and creation, so file permissions alone may not grant access.

### Q: What does least privilege mean for file access?
> level: Advanced | type: Conceptual | exp: 3–4 years

Give users and services only the permissions needed for their tasks, limiting accidental changes and unauthorized access.

## Practice

1. Explain the definition in your own words without reading it.
2. Identify the responsible operating-system component in this example: A service account can read a log directory but cannot edit protected system configuration files.
3. Explain the distinction: Read permission on a file differs from execute or traversal permission on its parent directory.

## Summary

- File permissions are access-control rules that determine which identities may read, write, execute or otherwise manipulate files and directories.
- Read permission on a file differs from execute or traversal permission on its parent directory.
