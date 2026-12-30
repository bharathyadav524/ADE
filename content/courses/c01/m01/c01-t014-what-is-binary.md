---
id: c01-t014
title: "What is Binary?"
status: published
sample: false
difficulty: Beginner
version: 1.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, what-is-binary]
objectives:
  - Explain what is binary in simple English.
  - Describe the internal process and give a real example.
prerequisites: [c01-t013]
related: [c01-t015]
glossary:
  - term: "What is Binary"
    definition: "Binary is a base-2 number system that represents values using only two digits: 0 and 1."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First complete lesson.
---

## Interview Question

**What is Binary?**

## Technical Definition

Binary is a base-2 number system that represents values using only two digits: 0 and 1.

## Simple Explanation

Think about what happens when a computer is given a task. **What is Binary** is one piece of that process. The important point is to identify what the component or idea does, what information enters it, and what result comes out. The definition above gives the precise meaning; the example below shows it in everyday work.

## Why It Matters

Digital circuits reliably distinguish two electrical states, so computers represent numbers, text and instructions as bit patterns.

## How It Works Internally

1. **Step 1:** A bit has a value of 0 or 1.
2. **Step 2:** Each position in a binary number represents a power of two.
3. **Step 3:** Add the values of positions containing 1 to convert to decimal.
4. **Step 4:** Programs interpret bit patterns according to data type and encoding.

## Visual Explanation

This diagram shows how **What is Binary?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  B["1 bit = 0 or 1"] --> BY["8 bits = 1 byte<br/>01000001 = 65 = 'A'"]
  BY --> KB["1 KB = 1024 bytes"] --> MB["1 MB = 1024 KB"] --> GB["1 GB = 1024 MB"]
```

## Real-World Example

Binary 1011 equals 1×8 + 0×4 + 1×2 + 1×1 = 11 in decimal.

## Comparisons

Decimal uses ten symbols (0–9); binary uses two (0–1); hexadecimal uses sixteen (0–9, A–F) as a compact way to write bit patterns.

## Common Mistakes

A binary pattern has no inherent meaning: 01000001 can represent decimal 65 or the letter A in ASCII.

## Interview Questions

### Q: What is Binary?
> level: Basic | type: Definition | exp: Fresher

Binary is a base-2 number system that represents values using only two digits: 0 and 1.

### Q: How do you convert binary 1101 to decimal?
> level: Intermediate | type: Internal working | exp: 1–2 years

Calculate 1×8 + 1×4 + 0×2 + 1×1 = 13.

### Q: Where could this concept matter in AI or Data Engineering?
> level: Advanced | type: Scenario-based | exp: 3–4 years

Digital circuits reliably distinguish two electrical states, so computers represent numbers, text and instructions as bit patterns. In an engineering interview, connect this idea to a measurable concern such as latency, capacity, throughput, reliability or correctness, rather than repeating only the definition.

## Practice

Explain **What is Binary** to a beginner in two sentences. Then describe the steps shown in the diagram without looking at the notes. Finally, relate the concept to the real-world example.

## Summary

- Binary is a base-2 number system that represents values using only two digits: 0 and 1.
- Digital circuits reliably distinguish two electrical states, so computers represent numbers, text and instructions as bit patterns.
