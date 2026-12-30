---
id: c01-t020
title: "What is a Thread?"
status: published
sample: false
difficulty: Intermediate
version: 1.0.0
updated: 2026-12-09
tags: [computer-science, operating-systems, what-is-a-thread]
objectives:
  - Explain the concept accurately in an interview.
  - Describe the mechanism and a real example.
prerequisites: [c01-t019]
related: [c01-t021]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Topic-specific rewrite with technical definition and operating-system example.
---

## Interview Question

**What is a Thread?**

## Technical Definition

A thread is the smallest independently schedulable execution sequence within a process. Threads in one process share the address space and open resources but have separate stacks, registers and execution state.

## Detailed Explanation

The OS scheduler selects runnable threads and assigns CPU time. Each thread has a stack and program counter. Threads share heap objects, so simultaneous access to mutable state may require locks or other synchronization.

The important distinction is that the operating system coordinates shared resources and enforces protection boundaries. Threads share memory; separate processes ordinarily do not. Shared memory makes races possible.

## Simple Explanation

Imagine the computer running several applications at once. The operating system provides the services that let those applications work without each application having to manage hardware directly. **A web server may use threads to handle several network connections while sharing application configuration.**

## Why It Matters

Understanding this topic helps diagnose resource conflicts, application failures and performance problems. The OS scheduler selects runnable threads and assigns CPU time. Each thread has a stack and program counter. Threads share heap objects, so simultaneous access to mutable state may require locks or other synchronization.

## How It Works Internally

1. **Request or event.** A web server may use threads to handle several network connections while sharing application configuration.
2. **OS mechanism.** The OS scheduler selects runnable threads and assigns CPU time. Each thread has a stack and program counter. Threads share heap objects, so simultaneous access to mutable state may require locks or other synchronization.
3. **Result.** The requested operation proceeds only if the operating system and the relevant resources can support it.
4. **Boundary to remember.** Threads share memory; separate processes ordinarily do not. Shared memory makes races possible.

## Visual Explanation

This diagram shows how **What is a Thread?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

A web server may use threads to handle several network connections while sharing application configuration.

## Comparisons

| Related idea | Key distinction |
|---|---|
| **What is a Thread** | A thread is the smallest independently schedulable execution sequence within a process. Threads in one process share the address space and open resources but have separate stacks, registers and execution state. |
| **Common misconception** | Threads share memory; separate processes ordinarily do not. Shared memory makes races possible. |

## Common Mistakes

- Threads share memory; separate processes ordinarily do not. Shared memory makes races possible.
- Confusing a visible interface with the underlying resource or mechanism. Identify the kernel, process, memory, storage or driver that actually performs the operation.

## Troubleshooting

If the example fails, first identify the operation and its error message. Check the relevant process state, permissions and resource availability. Reproduce the failure, examine operating-system logs or diagnostics, then verify one suspected cause at a time.

## Interview Questions

### Q: What is a Thread?
> level: Basic | type: Definition | exp: Fresher

A thread is the smallest independently schedulable execution sequence within a process. Threads in one process share the address space and open resources but have separate stacks, registers and execution state.

### Q: How does this work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

The OS scheduler selects runnable threads and assigns CPU time. Each thread has a stack and program counter. Threads share heap objects, so simultaneous access to mutable state may require locks or other synchronization.

### Q: What is a race condition?
> level: Advanced | type: Conceptual | exp: 3–4 years

A race condition occurs when a result depends on the timing of unsynchronized operations by multiple threads or tasks.

## Practice

1. Explain the definition in your own words without reading it.
2. Identify the responsible operating-system component in this example: A web server may use threads to handle several network connections while sharing application configuration.
3. Explain the distinction: Threads share memory; separate processes ordinarily do not. Shared memory makes races possible.

## Summary

- A thread is the smallest independently schedulable execution sequence within a process. Threads in one process share the address space and open resources but have separate stacks, registers and execution state.
- Threads share memory; separate processes ordinarily do not. Shared memory makes races possible.
