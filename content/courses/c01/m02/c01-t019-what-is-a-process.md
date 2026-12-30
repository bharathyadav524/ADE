---
id: c01-t019
title: "What is a Process?"
status: published
sample: false
difficulty: Intermediate
version: 1.0.0
updated: 2026-12-09
tags: [computer-science, operating-systems, what-is-a-process]
objectives:
  - Explain the concept accurately in an interview.
  - Describe the mechanism and a real example.
prerequisites: [c01-t018]
related: [c01-t020]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Topic-specific rewrite with technical definition and operating-system example.
---

## Interview Question

**What is a Process?**

## Technical Definition

A process is an executing program instance with its own virtual address space, resource handles, security context and one or more threads managed by the operating system.

## Detailed Explanation

The OS creates a process, maps executable code and shared libraries into virtual memory, initializes its state and starts a thread. It tracks resources and cleans them up when the process terminates. Separate processes normally have isolated address spaces.

The important distinction is that the operating system coordinates shared resources and enforces protection boundaries. A program is code stored on disk; a process is an active execution of that code.

## Simple Explanation

Imagine the computer running several applications at once. The operating system provides the services that let those applications work without each application having to manage hardware directly. **Running two independent Python scripts creates two processes, each with its own interpreter state and memory.**

## Why It Matters

Understanding this topic helps diagnose resource conflicts, application failures and performance problems. The OS creates a process, maps executable code and shared libraries into virtual memory, initializes its state and starts a thread. It tracks resources and cleans them up when the process terminates. Separate processes normally have isolated address spaces.

## How It Works Internally

1. **Request or event.** Running two independent Python scripts creates two processes, each with its own interpreter state and memory.
2. **OS mechanism.** The OS creates a process, maps executable code and shared libraries into virtual memory, initializes its state and starts a thread. It tracks resources and cleans them up when the process terminates. Separate processes normally have isolated address spaces.
3. **Result.** The requested operation proceeds only if the operating system and the relevant resources can support it.
4. **Boundary to remember.** A program is code stored on disk; a process is an active execution of that code.

## Visual Explanation

This diagram shows how **What is a Process?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  subgraph P1["Process A (own memory space)"]
    H1["Heap + code + data"]
    T1["Thread 1<br/>stack, registers"]
    T2["Thread 2<br/>stack, registers"]
    T1 --- H1
    T2 --- H1
  end
  subgraph P2["Process B (isolated)"]
    H2["Heap + code + data"]
    T3["Thread 1"] --- H2
  end
  OS["Operating system scheduler"] --> T1
  OS --> T2
  OS --> T3
```

## Real-World Example

Running two independent Python scripts creates two processes, each with its own interpreter state and memory.

## Comparisons

| Related idea | Key distinction |
|---|---|
| **What is a Process** | A process is an executing program instance with its own virtual address space, resource handles, security context and one or more threads managed by the operating system. |
| **Common misconception** | A program is code stored on disk; a process is an active execution of that code. |

## Common Mistakes

- A program is code stored on disk; a process is an active execution of that code.
- Confusing a visible interface with the underlying resource or mechanism. Identify the kernel, process, memory, storage or driver that actually performs the operation.

## Troubleshooting

If the example fails, first identify the operation and its error message. Check the relevant process state, permissions and resource availability. Reproduce the failure, examine operating-system logs or diagnostics, then verify one suspected cause at a time.

## Interview Questions

### Q: What is a Process?
> level: Basic | type: Definition | exp: Fresher

A process is an executing program instance with its own virtual address space, resource handles, security context and one or more threads managed by the operating system.

### Q: How does this work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

The OS creates a process, maps executable code and shared libraries into virtual memory, initializes its state and starts a thread. It tracks resources and cleans them up when the process terminates. Separate processes normally have isolated address spaces.

### Q: Why are processes isolated?
> level: Advanced | type: Conceptual | exp: 3–4 years

Address-space and permission isolation prevent one process from directly reading or corrupting another process’s memory.

## Practice

1. Explain the definition in your own words without reading it.
2. Identify the responsible operating-system component in this example: Running two independent Python scripts creates two processes, each with its own interpreter state and memory.
3. Explain the distinction: A program is code stored on disk; a process is an active execution of that code.

## Summary

- A process is an executing program instance with its own virtual address space, resource handles, security context and one or more threads managed by the operating system.
- A program is code stored on disk; a process is an active execution of that code.
