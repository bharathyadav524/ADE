---
id: c01-t007
title: "What is a CPU?"
status: published
sample: false
difficulty: Beginner
version: 1.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, what-is-a-cpu]
objectives:
  - Explain what is a cpu in simple English.
  - Describe the internal process and give a real example.
prerequisites: [c01-t006]
related: [c01-t008]
glossary:
  - term: "What is a CPU"
    definition: "The central processing unit (CPU) is the processor that executes machine instructions and coordinates arithmetic, logic, control flow and data movement."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First complete lesson.
---

## Interview Question

**What is a CPU?**

## Technical Definition

The central processing unit (CPU) is the processor that executes machine instructions and coordinates arithmetic, logic, control flow and data movement.

## Simple Explanation

Think about what happens when a computer is given a task. **What is a CPU** is one piece of that process. The important point is to identify what the component or idea does, what information enters it, and what result comes out. The definition above gives the precise meaning; the example below shows it in everyday work.

## Why It Matters

CPU capacity affects tasks such as parsing files, running application logic, compiling code and executing parts of data pipelines.

## How It Works Internally

1. **Step 1:** The instruction pointer identifies the next instruction.
2. **Step 2:** The fetch unit obtains it from cache or memory.
3. **Step 3:** The decoder determines the required operation.
4. **Step 4:** Execution units operate on registers and data.
5. **Step 5:** The CPU commits results and continues.

## Visual Explanation

This diagram shows how **What is a CPU?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  F["1 Fetch<br/>read instruction at PC"] --> D["2 Decode<br/>control unit interprets opcode"]
  D --> E["3 Execute<br/>ALU computes / memory access"]
  E --> W["4 Write back<br/>registers or RAM"]
  W -->|"PC = PC + 1"| F
  REG["Registers"] -.-> E
  CACHE["L1/L2/L3 cache"] -.-> F
```

## Real-World Example

A SQL query engine uses CPU time to compare values, calculate expressions, aggregate records and execute join algorithms.

## Comparisons

CPU cores execute general-purpose instruction streams; GPUs contain many parallel execution units optimized for suitable data-parallel work.

## Common Mistakes

Clock speed alone does not determine performance; architecture, core count, cache, memory access and workload matter.

## Interview Questions

### Q: What is a CPU?
> level: Basic | type: Definition | exp: Fresher

The central processing unit (CPU) is the processor that executes machine instructions and coordinates arithmetic, logic, control flow and data movement.

### Q: What is the difference between a CPU core and a thread?
> level: Intermediate | type: Internal working | exp: 1–2 years

A core is physical execution hardware. An operating-system thread is a schedulable sequence of instructions; simultaneous multithreading can expose multiple logical CPUs per core.

### Q: Where could this concept matter in AI or Data Engineering?
> level: Advanced | type: Scenario-based | exp: 3–4 years

CPU capacity affects tasks such as parsing files, running application logic, compiling code and executing parts of data pipelines. In an engineering interview, connect this idea to a measurable concern such as latency, capacity, throughput, reliability or correctness, rather than repeating only the definition.

## Practice

Explain **What is a CPU** to a beginner in two sentences. Then describe the steps shown in the diagram without looking at the notes. Finally, relate the concept to the real-world example.

## Summary

- The central processing unit (CPU) is the processor that executes machine instructions and coordinates arithmetic, logic, control flow and data movement.
- CPU capacity affects tasks such as parsing files, running application logic, compiling code and executing parts of data pipelines.
