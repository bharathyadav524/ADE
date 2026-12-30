---
id: c01-t023
title: "What is Memory Management?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-10
tags: [computer-science, operating-systems, what-is-memory-management]
objectives:
  - "Explain how an OS manages memory."
  - "Describe allocation, protection and freeing of memory."
  - "Recognise memory leaks and out-of-memory errors."
prerequisites: [c01-t022]
related: [c01-t024]
glossary:
  - term: "Memory management"
    definition: "The OS function that allocates, protects, tracks and frees RAM for processes, using virtual memory and paging."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-10
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is memory management?**

## Technical Definition

**Memory management** is the part of the OS that **allocates memory to processes, keeps track of what is used and free, protects each process’s memory from others, and reclaims memory when it is released**. Modern systems do this with **virtual memory**, **paging** and hardware support from the CPU’s **MMU (memory management unit)**.

## Simple Explanation

RAM is like a **hotel**. The OS is the receptionist: it gives each guest (process) rooms, makes sure guests cannot enter each other’s rooms, and cleans rooms when guests leave. When the hotel is full, it moves some luggage to a storage room (disk) — slower, but it keeps working.

## Why It Matters

Out-of-memory crashes are one of the most common failures in data jobs: pandas reading a big file, a Spark executor caching too much, or a container exceeding its memory limit and being killed (**OOMKilled** in Kubernetes).

## How It Works Internally

1. **Allocation:** when a program needs memory (for example creating a big list), the runtime asks the OS for more pages.
2. **Address translation:** each process uses **virtual addresses**; the MMU and the OS’s **page tables** map them to physical RAM.
3. **Protection:** a process can only access its own pages; touching another’s causes a fault (a *segmentation fault* / *access violation*).
4. **Paging/swapping:** when RAM is short, the OS moves rarely used pages to disk.
5. **Freeing:** when the process frees memory or exits, the OS gets those pages back.

Inside a program, the **heap** is managed by the language runtime. Python uses **reference counting + garbage collection** to free objects you no longer use.

## Visual Explanation

![Virtual memory pages mapped to RAM and disk](images/courses/c01/virtual-memory.svg "Page tables map each process’s virtual pages to physical frames or to disk")

## Practical Implementation

Watch memory being freed in Python:

```python
import sys

data = [0] * 10_000_000            # list with 10 million references
print("List size:", round(sys.getsizeof(data) / 1_000_000), "MB")

del data                            # remove the only reference
print("List deleted; Python can reuse that memory now")
```

## Expected Output

```output
List size: 80 MB
List deleted; Python can reuse that memory now
```

Each list slot is an 8-byte reference on 64-bit Python, so 10 million slots ≈ 80 MB.

## Comparisons

| Memory leak | Out of memory (OOM) |
|---|---|
| Memory that is no longer needed is never released | The program needs more memory than is available |
| Grows slowly over hours/days | Can happen immediately with big data |
| Fix: release references, close resources | Fix: process less at once, add memory |

## Common Mistakes

- **Keeping references in global lists or caches** that grow forever (a leak in long-running services).
- **Loading whole datasets** when chunks or streaming would work.
- **Setting container memory limits lower than the app needs**, causing repeated restarts.

## Interview Questions

### Q: What is memory management in an operating system?
> level: Basic | type: Definition | exp: Fresher

It is how the OS allocates RAM to processes, tracks used and free memory, protects each process’s memory from others and reclaims memory after use. It uses virtual memory, page tables and paging to disk when RAM is short.

### Q: What is a segmentation fault or access violation?
> level: Intermediate | type: Internal working | exp: 1–2 years

It is an error raised when a process tries to access memory it is not allowed to — for example an invalid pointer or another process’s memory. The MMU detects it, the OS raises a fault and usually terminates the process. It protects the rest of the system.

### Q: A long-running FastAPI service uses more memory every day until it is restarted. How do you find the cause?
> level: Advanced | type: Troubleshooting | exp: 3–4 years

It looks like a memory leak. Track memory over time (container metrics, `psutil`), then compare heap snapshots with `tracemalloc` or a profiler to see which objects keep growing. Common causes are unbounded in-memory caches, global lists, not closing DB connections or files, and large objects kept in request-scoped closures. Fix with bounded caches (`functools.lru_cache(maxsize=…)`), context managers and connection pools.

## Practice

Change `10_000_000` to `2_500_000`. What size do you expect?

## Summary

- The OS **allocates, protects, tracks and frees** memory.
- **Virtual memory + page tables + MMU** map addresses to RAM.
- **Leaks** grow slowly; **OOM** means too much data at once.
