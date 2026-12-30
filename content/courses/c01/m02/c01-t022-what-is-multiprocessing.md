---
id: c01-t022
title: "What is Multiprocessing?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-10
tags: [computer-science, operating-systems, what-is-multiprocessing]
objectives:
  - "Define multiprocessing and parallelism."
  - "Use Python multiprocessing for CPU-bound work."
  - "Know when multiprocessing helps and when it does not."
prerequisites: [c01-t021]
related: [c01-t023]
glossary:
  - term: "Multiprocessing"
    definition: "Running tasks truly in parallel on multiple CPU cores or processors, usually as separate processes."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-10
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is multiprocessing?**

## Technical Definition

**Multiprocessing** means a computer uses **two or more CPUs or cores to execute tasks at the same time** (true parallelism). In programming, it also means splitting work across **multiple processes**, each with its own memory, so that they can run on different cores.

## Simple Explanation

Multitasking is **one cook** switching between dishes. Multiprocessing is **four cooks** each making a dish at the same time. Four cooks finish four dishes about four times faster — if there is enough kitchen space and they do not keep waiting for each other.

## Why It Matters

CPU-heavy work — parsing millions of records, image processing, feature engineering — finishes much faster when spread over all cores. Spark takes this idea further, spreading work over the cores of **many machines**.

## How It Works Internally

1. The OS sees each core as a separate CPU it can schedule on (**symmetric multiprocessing, SMP**).
2. A program starts several worker **processes** (or the OS runs several programs).
3. The scheduler places them on different cores, so they run at the same moment.
4. Workers exchange data through **pipes, queues or shared memory**; this costs time (data is copied/serialised).
5. Results are combined at the end.

**Speed-up limit (Amdahl’s law):** if 20% of a job cannot be parallelised, even infinite cores give at most 5× speed-up.

## Visual Explanation

![Multitasking vs multiprocessing](images/courses/c01/multitasking-vs-multiprocessing.svg "Three cores run three tasks at the same time")

## Practical Implementation

Square numbers using all cores with a process pool:

```python
from multiprocessing import Pool

def square(n):
    return n * n

if __name__ == "__main__":          # required on Windows
    with Pool(processes=4) as pool:
        result = pool.map(square, [1, 2, 3, 4, 5, 6, 7, 8])
    print(result)
```

## Expected Output

```output
[1, 4, 9, 16, 25, 36, 49, 64]
```

`pool.map` keeps the original order even though the work ran in parallel. For tiny tasks like this the overhead of starting processes is larger than the work; multiprocessing pays off for heavy calculations.

## Comparisons

| Multiprocessing | Multithreading (Python) |
|---|---|
| Separate processes, separate memory | Threads share one process’s memory |
| Real parallel CPU work (each has its own GIL) | GIL limits CPU-bound Python code |
| Higher memory use, data must be copied | Lighter, easy data sharing |
| Best for CPU-bound work | Best for I/O-bound work |

## Common Mistakes

- **Missing `if __name__ == "__main__":` on Windows**, causing errors or endless process creation.
- **Sending huge data to workers**, so copying costs more than the computation saves.
- **Using more processes than cores** for CPU work — extra processes just compete.

## Interview Questions

### Q: What is multiprocessing?
> level: Basic | type: Definition | exp: Fresher

Multiprocessing is using multiple CPUs or cores to run tasks truly in parallel. In software, work is split across separate processes that the OS can schedule on different cores at the same time.

### Q: What is the difference between multitasking and multiprocessing?
> level: Intermediate | type: Comparison | exp: Fresher

Multitasking shares one CPU’s time among many tasks by switching quickly (concurrency). Multiprocessing uses several CPUs or cores so tasks run at the same instant (parallelism). Modern systems do both.

### Q: You parallelised a Python job over 8 processes but it is only 2× faster. Why?
> level: Advanced | type: Troubleshooting | exp: 3–4 years

Possible reasons: part of the job is sequential (Amdahl’s law); the job is I/O-bound, so cores wait on disk or network; large data is pickled and copied to each worker; uneven task sizes leave some workers idle; or the machine has fewer physical cores than assumed. Profile first, send smaller inputs (file paths instead of data), balance chunks with `chunksize`, and consider Spark or vectorised libraries.

## Practice

1. Run the example with `range(1, 11)`. What is the output?
2. If 10% of a job is sequential, what is the maximum speed-up with unlimited cores?

## Summary

- Multiprocessing = **true parallel** execution on **multiple cores**.
- In Python, use it for **CPU-bound** work; remember `__main__` on Windows.
- Speed-up is limited by **sequential parts** and **data copying**.
