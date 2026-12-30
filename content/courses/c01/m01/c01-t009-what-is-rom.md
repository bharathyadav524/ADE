---
id: c01-t009
title: "What is ROM?"
status: published
sample: false
difficulty: Beginner
version: 1.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, what-is-rom]
objectives:
  - Explain what is rom in simple English.
  - Describe the internal process and give a real example.
prerequisites: [c01-t008]
related: [c01-t010]
glossary:
  - term: "What is ROM"
    definition: "Read-only memory (ROM) traditionally refers to nonvolatile memory containing instructions or data that persist without power; modern firmware commonly resides in rewritable flash memory."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First complete lesson.
---

## Interview Question

**What is ROM?**

## Technical Definition

Read-only memory (ROM) traditionally refers to nonvolatile memory containing instructions or data that persist without power; modern firmware commonly resides in rewritable flash memory.

## Simple Explanation

Think about what happens when a computer is given a task. **What is ROM** is one piece of that process. The important point is to identify what the component or idea does, what information enters it, and what result comes out. The definition above gives the precise meaning; the example below shows it in everyday work.

## Why It Matters

A machine needs persistent startup instructions before the operating system has loaded.

## How It Works Internally

1. **Step 1:** Power is applied.
2. **Step 2:** Firmware stored in nonvolatile memory begins execution.
3. **Step 3:** Firmware initializes hardware and selects a boot device.
4. **Step 4:** The bootloader loads the operating system.

## Visual Explanation

Concept map for **What is ROM?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Computer Fundamentals"] --> T(["What is ROM?"])
  T --> D["What it is<br/>Read-only memory (ROM)<br/>traditionally refers to<br/>nonvolatile memory containing<br/>instructions or data that persist<br/>without ..."]
  T --> W["Why it matters<br/>A machine needs persistent startup<br/>instructions before the operating<br/>system has loaded."]
  D --> E["Real example<br/>A PC uses UEFI firmware stored in<br/>flash memory to initialize<br/>hardware and start the OS."]
  D --> M["Watch out<br/>Do not assume all firmware is<br/>physically unchangeable ROM, many<br/>devices support signed firmware<br/>..."]
```

## Real-World Example

A PC uses UEFI firmware stored in flash memory to initialize hardware and start the OS.

## Comparisons

RAM loses its contents without power; ROM or flash retains contents. Unlike traditional ROM, flash can be updated.

## Common Mistakes

Do not assume all firmware is physically unchangeable ROM; many devices support signed firmware updates.

## Interview Questions

### Q: What is ROM?
> level: Basic | type: Definition | exp: Fresher

Read-only memory (ROM) traditionally refers to nonvolatile memory containing instructions or data that persist without power; modern firmware commonly resides in rewritable flash memory.

### Q: Is ROM the same as firmware?
> level: Intermediate | type: Internal working | exp: 1–2 years

ROM describes a memory technology or category; firmware is software stored in nonvolatile memory, often modern flash rather than fixed ROM.

### Q: Where could this concept matter in AI or Data Engineering?
> level: Advanced | type: Scenario-based | exp: 3–4 years

A machine needs persistent startup instructions before the operating system has loaded. In an engineering interview, connect this idea to a measurable concern such as latency, capacity, throughput, reliability or correctness, rather than repeating only the definition.

## Practice

Explain **What is ROM** to a beginner in two sentences. Then describe the steps shown in the diagram without looking at the notes. Finally, relate the concept to the real-world example.

## Summary

- Read-only memory (ROM) traditionally refers to nonvolatile memory containing instructions or data that persist without power; modern firmware commonly resides in rewritable flash memory.
- A machine needs persistent startup instructions before the operating system has loaded.
