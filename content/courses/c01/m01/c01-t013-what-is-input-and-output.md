---
id: c01-t013
title: "What is Input and Output?"
status: published
sample: false
difficulty: Beginner
version: 1.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, what-is-input-and-output]
objectives:
  - Explain what is input and output in simple English.
  - Describe the internal process and give a real example.
prerequisites: [c01-t012]
related: [c01-t014]
glossary:
  - term: "What is Input and Output"
    definition: "Input is data or commands entering a computer; output is information or signals produced by the computer after processing."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First complete lesson.
---

## Interview Question

**What is Input and Output?**

## Technical Definition

Input is data or commands entering a computer; output is information or signals produced by the computer after processing.

## Simple Explanation

Think about what happens when a computer is given a task. **What is Input and Output** is one piece of that process. The important point is to identify what the component or idea does, what information enters it, and what result comes out. The definition above gives the precise meaning; the example below shows it in everyday work.

## Why It Matters

Input/output (I/O) is how programs interact with users, files, devices, networks and other systems.

## How It Works Internally

1. **Step 1:** An input device or network supplies bytes or events.
2. **Step 2:** The OS driver and kernel expose them to a program.
3. **Step 3:** The program processes the data.
4. **Step 4:** The OS sends output to a screen, disk, printer or network endpoint.

## Visual Explanation

Concept map for **What is Input and Output?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Computer Fundamentals"] --> T(["What is Input and Output?"])
  T --> D["What it is<br/>Input is data or commands entering<br/>a computer, output is information<br/>or signals produced by the<br/>computer after ..."]
  T --> W["Why it matters<br/>Input/output (I/O) is how programs<br/>interact with users, files,<br/>devices, networks and other<br/>systems."]
  D --> E["Real example<br/>An API receives an HTTP request as<br/>input, queries a database, and<br/>returns a JSON response as output."]
  D --> M["Watch out<br/>Disk I/O and network I/O can<br/>dominate runtime even when CPU<br/>usage is low."]
```

## Real-World Example

An API receives an HTTP request as input, queries a database, and returns a JSON response as output.

## Comparisons

CPU work transforms data; I/O moves data between the computer and external devices or services.

## Common Mistakes

Disk I/O and network I/O can dominate runtime even when CPU usage is low.

## Interview Questions

### Q: What is Input and Output?
> level: Basic | type: Definition | exp: Fresher

Input is data or commands entering a computer; output is information or signals produced by the computer after processing.

### Q: What is an I/O-bound task?
> level: Intermediate | type: Internal working | exp: 1–2 years

A task whose runtime is mainly spent waiting for data transfer or device operations rather than executing CPU instructions.

### Q: Where could this concept matter in AI or Data Engineering?
> level: Advanced | type: Scenario-based | exp: 3–4 years

Input/output (I/O) is how programs interact with users, files, devices, networks and other systems. In an engineering interview, connect this idea to a measurable concern such as latency, capacity, throughput, reliability or correctness, rather than repeating only the definition.

## Practice

Explain **What is Input and Output** to a beginner in two sentences. Then describe the steps shown in the diagram without looking at the notes. Finally, relate the concept to the real-world example.

## Summary

- Input is data or commands entering a computer; output is information or signals produced by the computer after processing.
- Input/output (I/O) is how programs interact with users, files, devices, networks and other systems.
