---
id: c01-t006
title: "How Does a Computer Work Internally?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, how-does-a-computer-work-internally]
objectives:
  - "Trace what happens inside a computer when a program runs."
  - "Explain the fetch–decode–execute cycle with an example."
  - "Connect CPU, RAM, storage and I/O in one flow."
prerequisites: [c01-t005]
related: [c01-t007]
glossary:
  - term: "Instruction cycle"
    definition: "The repeating fetch–decode–execute–write-back steps a CPU uses to run each machine instruction."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-09
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**How does a computer work internally?**

## Technical Definition

Internally, a computer runs programs by having the **CPU repeatedly fetch instructions from memory, decode them, execute them and write back the results** (the *instruction cycle*), while the **operating system** moves programs and data between **storage, RAM and I/O devices**.

## Simple Explanation

Imagine you double-click **Calculator** and type `25 + 15`:

1. The OS copies the Calculator program from the **SSD** into **RAM**.
2. Your key presses travel from the **keyboard** to the OS, which passes them to Calculator.
3. The **CPU** runs Calculator’s instructions: it puts 25 and 15 into **registers** and the **ALU** adds them.
4. The result `40` goes back to RAM, and the OS asks the display driver to draw it on the **screen**.

All of this takes a tiny fraction of a second because a modern CPU can execute billions of simple instructions per second.

## Why It Matters

When code is slow, it is slow at one of these steps: waiting for **disk** to load data, waiting for **RAM**, doing heavy **CPU** work, or waiting for **network/output**. Engineers who understand this flow make better decisions about caching, batching and parallelism.

## How It Works Internally

**The instruction cycle (repeats for every instruction):**

1. **Fetch** – the CPU reads the next instruction from the address in the **Program Counter (PC)**, usually from cache or RAM.
2. **Decode** – the **control unit** works out what the instruction means, for example `ADD R1, R2`.
3. **Execute** – the **ALU** performs the operation: `25 + 15 = 40`.
4. **Write back** – the result is stored in a register (or memory) and the PC moves to the next instruction.

Modern CPUs **pipeline** these steps (work on several instructions at different stages at the same time) and have several **cores** running in parallel.

## Visual Explanation

![The fetch, decode, execute and write-back cycle](images/courses/c01/fetch-decode-execute.svg "The CPU repeats fetch → decode → execute → write back for every instruction")

![Input, processing, storage and output](images/courses/c01/computer-ipo.svg "The full path from keyboard to screen")

## Real-World Example

**Opening a 2 GB CSV in Excel takes time even on a fast PC.** The CPU is fast, but the data must first be read from **storage** into **RAM**. On an old HDD this takes much longer than on an NVMe SSD. Once the data is in RAM, sorting and filtering are much faster. This is the same reason Spark caches frequently used data in memory.

## Comparisons

| Step | Main hardware | Typical bottleneck |
|---|---|---|
| Load program/data | Storage → RAM | slow disk |
| Process | CPU (registers, ALU, cache) | heavy calculations |
| Hold working data | RAM | not enough RAM → swapping |
| Show/send result | GPU, display, network | slow network |

## Common Mistakes

- **Thinking the CPU works directly on files on disk.** Data must be loaded into RAM (and cache/registers) first.
- **Believing higher GHz always means faster.** Cores, cache size, memory speed and the type of work matter too.
- **Ignoring I/O.** Many data jobs are limited by disk or network, not CPU.

## Interview Questions

### Q: Explain the fetch–decode–execute cycle.
> level: Basic | type: Internal working | exp: Fresher

The CPU **fetches** the next instruction from memory using the program counter, the control unit **decodes** it to understand the operation and operands, the ALU or another unit **executes** it, and the result is **written back** to a register or memory. Then the program counter moves on and the cycle repeats.

### Q: Why does a program need to be in RAM to run?
> level: Intermediate | type: Conceptual | exp: Fresher

The CPU can fetch instructions and data quickly only from its registers, caches and main memory. Storage such as an SSD is far slower and is accessed through I/O, so the OS loads the program and the data it is using into RAM first.

### Q: A report job spends most of its time with low CPU usage. What does that suggest?
> level: Advanced | type: Troubleshooting | exp: 1–2 years

The CPU is waiting, so the job is likely **I/O-bound**: reading from disk, waiting for the network or database, or swapping because RAM is full. Check disk and network throughput and memory usage, then improve the slow stage — use faster storage, columnar formats such as Parquet, push filters to the source, or read in parallel.

## Practice

1. Write the four steps the CPU uses to run `ADD R1, R2` when R1 = 7 and R2 = 5. What is in R1 at the end?
2. Open Task Manager and copy a large file. Which resource rises the most: CPU, memory or disk?

## Summary

- Programs move **storage → RAM → CPU**; results go to **RAM → storage or output**.
- The CPU repeats **fetch → decode → execute → write back** billions of times per second.
- Slow programs are usually waiting on **disk, memory or network**, not just the CPU.
