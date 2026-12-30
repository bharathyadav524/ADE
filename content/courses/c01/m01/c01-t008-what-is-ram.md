---
id: c01-t008
title: "What is RAM?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, what-is-ram]
objectives:
  - "Explain what RAM is and why it is volatile."
  - "Describe how programs use RAM while running."
  - "Recognise out-of-memory and swapping problems."
prerequisites: [c01-t007]
related: [c01-t009]
glossary:
  - term: "RAM"
    definition: "Random Access Memory: fast, temporary, volatile main memory that holds running programs and their data."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-09
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is RAM?**

## Technical Definition

**RAM (Random Access Memory)** is the computer’s **main memory**: fast, **volatile** memory that holds the **programs currently running and the data they are using**. “Random access” means any location can be read or written directly in roughly the same time. Most PCs use **DRAM**.

## Simple Explanation

RAM is your **work desk**; storage (SSD) is your **cupboard**. To work on a file you take it out of the cupboard and put it on the desk. A bigger desk lets you work on more things at once. When the power goes off, the desk is cleared — that is why unsaved work is lost.

## Why It Matters

In data engineering, RAM decides how much data you can process at once. Loading a 10 GB CSV into **pandas** on a laptop with 8 GB RAM will fail or become very slow. Spark spreads data across many machines’ RAM for exactly this reason.

## How It Works Internally

1. When you open an app, the OS loads it from storage into RAM.
2. Each process gets its own **virtual address space**; the OS maps it to physical RAM.
3. The CPU reads and writes RAM through the **memory controller**, using caches to avoid going to RAM every time.
4. If RAM fills up, the OS moves less-used memory pages to disk (**swap / page file**). Disk is much slower, so everything slows down.
5. If memory still runs out, a program can crash with an **out-of-memory (OOM)** error.

## Visual Explanation

![Memory hierarchy: registers, cache, RAM, SSD and HDD](images/courses/c01/memory-hierarchy.svg "RAM sits between the fast CPU caches and the much slower storage")

## Practical Implementation

See how much memory Python objects use:

```python
import sys

numbers = list(range(1_000_000))
print("One small int:", sys.getsizeof(0), "bytes")
print("List object only:", round(sys.getsizeof(numbers) / 1_000_000, 1), "MB")
```

## Expected Output

```output
One small int: 28 bytes
List object only: 8.0 MB
```

Values are from 64-bit CPython and may differ slightly by version. The list stores 1,000,000 references (8 bytes each); the integer objects themselves use extra memory on top. This is why pure-Python data structures use much more RAM than the raw data.

## Comparisons

| RAM | Storage (SSD/HDD) |
|---|---|
| Volatile: cleared at power off | Non-volatile: keeps data |
| Very fast (~100 ns) | Slower (SSD ~0.1 ms, HDD ~10 ms) |
| Smaller: 8–64 GB typical | Larger: 256 GB to many TB |
| Holds running programs | Holds files and installed apps |

## Common Mistakes

- **Saying “my laptop has 512 GB memory” for SSD size.** That is storage; RAM is usually 8–32 GB.
- **Loading an entire large file into memory** when you could read it in chunks.
- **Ignoring swapping.** High disk activity with full RAM means the system is paging.

## Interview Questions

### Q: What is RAM and why is it called volatile?
> level: Basic | type: Definition | exp: Fresher

RAM is the main memory that holds running programs and their data so the CPU can access them quickly. It is volatile because it needs power to keep data; when the computer turns off, the contents are lost.

### Q: What happens when a computer runs out of RAM?
> level: Intermediate | type: Internal working | exp: Fresher

The OS starts **swapping/paging**: it moves less-used memory pages to a page file on disk. Because disk is thousands of times slower than RAM, the system becomes very slow. If memory is still not enough, the OS or runtime kills the process or it fails with an out-of-memory error.

### Q: A pandas job crashes on a 12 GB CSV with 16 GB RAM. How would you fix it?
> level: Advanced | type: Scenario-based | exp: 1–2 years

A 12 GB CSV can need several times that in RAM once parsed. Options: read in **chunks** (`chunksize=`), read only needed columns (`usecols=`), use smaller data types (`category`, `int32`), convert to **Parquet** and read selectively, or move to a distributed engine such as Spark when the data keeps growing.

## Practice

1. Open Task Manager → Memory. How much RAM is in use right now? Which app uses the most?
2. Change `range(1_000_000)` to `range(10_000_000)`. Predict the list size before you run it.

## Summary

- RAM is **fast, temporary, volatile** main memory for running programs.
- Full RAM causes **swapping** (slow) and then **out-of-memory** errors.
- For big data, read **in chunks** or use **distributed** engines.
