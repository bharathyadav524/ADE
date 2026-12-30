---
id: c01-t002
title: "What is Hardware?"
status: published
sample: false
difficulty: Beginner
version: 1.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, what-is-hardware]
objectives:
  - Explain what is hardware in simple English.
  - Describe the internal process and give a real example.
prerequisites: [c01-t001]
related: [c01-t003]
glossary:
  - term: "What is Hardware"
    definition: "Hardware means the physical parts of a computing system: CPU, RAM, motherboard, storage, network adapters and input/output devices."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First complete lesson.
---

## Interview Question

**What is Hardware?**

## Technical Definition

Hardware means the physical parts of a computing system: CPU, RAM, motherboard, storage, network adapters and input/output devices.

## Simple Explanation

Think about what happens when a computer is given a task. **What is Hardware** is one piece of that process. The important point is to identify what the component or idea does, what information enters it, and what result comes out. The definition above gives the precise meaning; the example below shows it in everyday work.

## Why It Matters

Hardware provides the processing, memory, storage and connectivity on which software depends.

## How It Works Internally

1. **Step 1:** A power supply delivers electrical power.
2. **Step 2:** Firmware initializes essential components.
3. **Step 3:** The operating system detects and controls devices through drivers.
4. **Step 4:** Applications request services, and hardware performs the underlying work.

## Visual Explanation

Concept map for **What is Hardware?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Computer Fundamentals"] --> T(["What is Hardware?"])
  T --> D["What it is<br/>Hardware means the physical parts<br/>of a computing system: CPU, RAM,<br/>motherboard, storage, network<br/>adapters and ..."]
  T --> W["Why it matters<br/>Hardware provides the processing,<br/>memory, storage and connectivity<br/>on which software depends."]
  D --> E["Real example<br/>When a Python program saves a CSV<br/>file, the operating system uses a<br/>storage driver to write data to an<br/>SSD."]
  D --> M["Watch out<br/>A GPU is not automatically faster<br/>for every task, its architecture<br/>benefits suitable parallel ..."]
```

## Real-World Example

When a Python program saves a CSV file, the operating system uses a storage driver to write data to an SSD.

## Comparisons

Hardware is physical; software consists of executable instructions and associated data.

## Common Mistakes

A GPU is not automatically faster for every task; its architecture benefits suitable parallel workloads.

## Interview Questions

### Q: What is Hardware?
> level: Basic | type: Definition | exp: Fresher

Hardware means the physical parts of a computing system: CPU, RAM, motherboard, storage, network adapters and input/output devices.

### Q: How does software communicate with hardware?
> level: Intermediate | type: Internal working | exp: 1–2 years

Applications use operating-system interfaces; the kernel and device drivers translate requests into device-specific operations.

### Q: Where could this concept matter in AI or Data Engineering?
> level: Advanced | type: Scenario-based | exp: 3–4 years

Hardware provides the processing, memory, storage and connectivity on which software depends. In an engineering interview, connect this idea to a measurable concern such as latency, capacity, throughput, reliability or correctness, rather than repeating only the definition.

## Practice

Explain **What is Hardware** to a beginner in two sentences. Then describe the steps shown in the diagram without looking at the notes. Finally, relate the concept to the real-world example.

## Summary

- Hardware means the physical parts of a computing system: CPU, RAM, motherboard, storage, network adapters and input/output devices.
- Hardware provides the processing, memory, storage and connectivity on which software depends.
