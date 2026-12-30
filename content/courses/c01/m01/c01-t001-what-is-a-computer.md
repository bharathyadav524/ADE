---
id: c01-t001
title: "What is a Computer?"
status: published
sample: false
difficulty: Beginner
version: 1.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, what-is-a-computer]
objectives:
  - Explain what is a computer in simple English.
  - Describe the internal process and give a real example.
prerequisites: []
related: [c01-t002]
glossary:
  - term: "What is a Computer"
    definition: "A computer is a programmable electronic system that accepts input, executes stored instructions to process data, retains information in memory or storage, and produces output."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First complete lesson.
---

## Interview Question

**What is a Computer?**

## Technical Definition

A computer is a programmable electronic system that accepts input, executes stored instructions to process data, retains information in memory or storage, and produces output.

## Simple Explanation

Think about what happens when a computer is given a task. **What is a Computer** is one piece of that process. The important point is to identify what the component or idea does, what information enters it, and what result comes out. The definition above gives the precise meaning; the example below shows it in everyday work.

## Why It Matters

Every Python program, SQL query, cloud service and AI model eventually runs as instructions on computing hardware.

## How It Works Internally

1. **Step 1:** A keyboard, sensor, file or network supplies input.
2. **Step 2:** The operating system loads the relevant program and data into RAM.
3. **Step 3:** The CPU fetches, decodes and executes machine instructions.
4. **Step 4:** The program writes results to memory, storage or an output device.

## Visual Explanation

This diagram shows how **What is a Computer?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  IN["Input devices<br/>keyboard, sensor, network"] --> CPU
  subgraph SYS["Computer"]
    CPU["CPU<br/>fetch - decode - execute"] <--> RAM["RAM<br/>running programs + data"]
    RAM <--> DISK[("Storage<br/>SSD / HDD")]
  end
  CPU --> OUT["Output<br/>screen, file, network"]
```

## Real-World Example

When you search for a file, the keyboard provides input, the operating system locates the file, and the screen displays the result.

## Comparisons

A calculator follows a narrow set of operations; a general-purpose computer runs many different programs.

## Common Mistakes

A computer does not automatically understand a goal. Software specifies the operations to perform.

## Interview Questions

### Q: What is a Computer?
> level: Basic | type: Definition | exp: Fresher

A computer is a programmable electronic system that accepts input, executes stored instructions to process data, retains information in memory or storage, and produces output.

### Q: How does a computer execute a program?
> level: Intermediate | type: Internal working | exp: 1–2 years

The operating system loads the executable and its data into memory, schedules CPU time, and the CPU repeatedly fetches, decodes and executes instructions until the program exits.

### Q: Where could this concept matter in AI or Data Engineering?
> level: Advanced | type: Scenario-based | exp: 3–4 years

Every Python program, SQL query, cloud service and AI model eventually runs as instructions on computing hardware. In an engineering interview, connect this idea to a measurable concern such as latency, capacity, throughput, reliability or correctness, rather than repeating only the definition.

## Practice

Explain **What is a Computer** to a beginner in two sentences. Then describe the steps shown in the diagram without looking at the notes. Finally, relate the concept to the real-world example.

## Summary

- A computer is a programmable electronic system that accepts input, executes stored instructions to process data, retains information in memory or storage, and produces output.
- Every Python program, SQL query, cloud service and AI model eventually runs as instructions on computing hardware.
