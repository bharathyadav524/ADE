---
id: c01-t007
title: "What is a CPU?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, what-is-a-cpu]
objectives:
  - "Define a CPU and name its main parts."
  - "Explain the role of the control unit, ALU, registers and cache."
  - "Compare CPU with GPU, cores and threads."
prerequisites: [c01-t006]
related: [c01-t008]
glossary:
  - term: "CPU"
    definition: "The central processing unit: the processor that executes program instructions using its control unit, ALU, registers and cache."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-09
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is a CPU?**

## Technical Definition

The **CPU (Central Processing Unit)** is the main general-purpose processor of a computer. It **executes program instructions**: arithmetic, logic, comparisons, data movement and decisions. Its key parts are the **control unit, ALU, registers and cache**, and modern CPUs contain several **cores**.

## Simple Explanation

The CPU is the part that actually **does the work**. Every click, every Python line and every SQL query becomes thousands or millions of tiny instructions such as *load a number*, *add*, *compare* and *jump*. The CPU runs them one after another, very fast.

| Part | What it does |
|---|---|
| **Control unit** | Reads each instruction and tells the other parts what to do. |
| **ALU** (Arithmetic Logic Unit) | Does maths (add, subtract) and logic (compare, AND, OR). |
| **Registers** | Tiny, fastest storage inside the core, holding values being used right now. |
| **Cache (L1, L2, L3)** | Small fast memory on the chip that keeps recently used data close. |
| **Cores** | Independent processing units; 8 cores can run 8 instruction streams at once. |

## Why It Matters

CPU power decides how fast code runs when it is **compute-bound**: parsing JSON, transforming data, compressing files or running Python loops. In Spark and Databricks, the number of **cores** decides how many tasks run in parallel.

## How It Works Internally

1. The **program counter** holds the address of the next instruction.
2. The instruction is fetched from **L1 cache** (or L2, L3, then RAM if not cached).
3. The **control unit** decodes it.
4. The **ALU** executes it using values in **registers**.
5. The result goes back to a register; the next instruction begins.

The **memory controller** (built into modern CPUs) moves data between the caches and **RAM**.

## Visual Explanation

![CPU architecture: control unit, ALU, registers, caches and memory controller](images/courses/c01/cpu-architecture.svg "Inside one CPU core: the control unit directs the ALU, which works on registers fed by the caches")

![The fetch, decode, execute cycle](images/courses/c01/fetch-decode-execute.svg "How the CPU runs one instruction")

## Practical Implementation

See how many CPU cores (logical processors) your computer has:

```python
import os

cores = os.cpu_count()
print(f"Logical CPUs: {cores}")
print(f"A Spark job on this machine could run about {cores} tasks at the same time.")
```

## Expected Output

```output
Logical CPUs: 8
A Spark job on this machine could run about 8 tasks at the same time.
```

The number depends on your machine. `os.cpu_count()` returns **logical** CPUs; with hyper-threading, a 4-core CPU can show 8.

## Comparisons

| CPU | GPU |
|---|---|
| A few powerful cores (for example 4–64) | Thousands of simpler cores |
| Best at varied, step-by-step logic | Best at the same maths on lots of data at once |
| Runs the OS, apps, databases, Python | Graphics, deep learning training and inference |

| Core | Thread |
|---|---|
| Physical hardware that executes instructions | A sequence of instructions scheduled by the OS |
| Fixed number per CPU | Can be many more than cores |

## Common Mistakes

- **Judging a CPU only by GHz.** Core count, cache, architecture and memory speed matter too.
- **Expecting a single-threaded Python loop to use all cores.** One loop usually uses one core.
- **Calling the computer case “the CPU”.** The CPU is the chip under the cooler.

## Interview Questions

### Q: What is a CPU and what are its main components?
> level: Basic | type: Definition | exp: Fresher

The CPU is the main processor that executes program instructions. Its components are the **control unit** (decodes instructions and directs execution), the **ALU** (arithmetic and logic), **registers** (tiny, fastest storage for current values) and **cache** (fast on-chip memory for recently used data). Modern CPUs have multiple cores.

### Q: Why does a CPU need cache if it already has RAM?
> level: Intermediate | type: Internal working | exp: 1–2 years

RAM is much slower than the CPU — a RAM access can take around 100 ns, while an L1 cache access takes around 1 ns. Cache keeps recently and frequently used data close to the cores, so the CPU waits less. Programs that read data in order (good locality) benefit the most.

### Q: CPU vs GPU — when would you use each in an AI or data project?
> level: Advanced | type: Comparison | exp: 3–4 years

Use the **CPU** for general logic: ETL code, APIs, databases, orchestration, and small models. Use the **GPU** for highly parallel numeric work: training deep learning models and running large models for inference. Most real systems use both: the CPU prepares data and controls the flow, the GPU does the heavy matrix maths.

## Practice

1. Run the Python example. How many logical CPUs do you have?
2. Explain in one sentence why 8 cores can finish 8 independent tasks faster than 1 core.

## Summary

- The CPU **executes instructions**; its parts are the **control unit, ALU, registers and cache**.
- Cache exists because **RAM is much slower** than the CPU.
- More **cores** = more work in parallel; **GPUs** are better for massive parallel maths.
