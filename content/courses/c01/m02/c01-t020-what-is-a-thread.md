---
id: c01-t020
title: "What is a Thread?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-10
tags: [computer-science, operating-systems, what-is-a-thread]
objectives:
  - "Define a thread and how it differs from a process."
  - "Explain what threads share and what they do not."
  - "Run a simple multi-threaded Python example."
prerequisites: [c01-t019]
related: [c01-t021]
glossary:
  - term: "Thread"
    definition: "The smallest unit of execution scheduled by the OS; threads inside one process share its memory but have their own stack and registers."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-10
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is a thread?**

## Technical Definition

A **thread** is the **smallest unit of execution** that the OS schedules on a CPU core. A process has one or more threads. Threads of the same process **share** its code, heap memory and open files, but each has its **own stack, registers and program counter**.

## Simple Explanation

A process is a **restaurant kitchen**; threads are the **cooks** in it. All cooks share the same fridge and ingredients (shared memory), but each cook follows their own recipe step (own stack and program counter). More cooks can finish more dishes — but if two grab the same pan at once, there is trouble (race condition).

## Why It Matters

Web servers handle many requests with threads, browsers render pages and download files in parallel threads, and Python data tools use threads for **I/O-bound** work such as calling many APIs at once.

## How It Works Internally

1. A process starts with a **main thread**.
2. The program creates more threads (for example `threading.Thread` in Python).
3. The OS scheduler runs threads on available cores, switching between them (**context switch**).
4. Because threads share memory, changing the same variable from two threads needs a **lock**.
5. In CPython, the **GIL** lets only one thread run Python bytecode at a time, so threads help with **I/O waiting**, not with CPU-heavy Python code (use processes for that). Python 3.13 added an optional free-threaded build without the GIL.

## Visual Explanation

![One process with three threads sharing memory](images/courses/c01/process-vs-thread.svg "Threads share code, heap and files; each has its own stack, registers and program counter")

## Practical Implementation

Download three “files” at the same time. Each download waits 1 second (like a network call):

```python
import threading, time

results = {}

def download(name):
    time.sleep(1)               # pretend network wait
    results[name] = f"{name} done"

start = time.time()
threads = [threading.Thread(target=download, args=(f"file{i}",)) for i in range(1, 4)]
for t in threads: t.start()
for t in threads: t.join()      # wait for all threads

print(sorted(results.values()))
print(f"Took about {round(time.time() - start)} second(s)")
```

## Expected Output

```output
['file1 done', 'file2 done', 'file3 done']
Took about 1 second(s)
```

Done one after another, this would take about 3 seconds. Threads overlap the waiting, so it takes about 1 second.

## Comparisons

| Process | Thread |
|---|---|
| Own memory space | Shares the process’s memory |
| Heavier to create | Lighter to create |
| Isolated: a crash does not affect others | A crash can bring down the whole process |
| Communicate via pipes, sockets, files | Communicate through shared variables (needs locks) |
| Python: good for CPU-heavy work | Python: good for I/O-heavy work |

## Common Mistakes

- **Using threads to speed up CPU-heavy Python code.** The GIL limits this; use `multiprocessing`.
- **Updating shared data without a lock** — results become wrong randomly (race condition).
- **Forgetting `join()`**, so the program continues before threads finish.

## Interview Questions

### Q: What is a thread?
> level: Basic | type: Definition | exp: Fresher

A thread is the smallest unit of execution scheduled by the OS. A process can have many threads; they share its memory and resources but each has its own stack, registers and program counter.

### Q: What is the difference between a process and a thread?
> level: Intermediate | type: Comparison | exp: Fresher

A process has its own isolated memory and resources; a thread runs inside a process and shares its memory with other threads. Threads are lighter and communicate easily but need synchronisation; processes are heavier but isolated, so one crashing does not affect another.

### Q: When would you use threads vs processes in Python for a data pipeline?
> level: Advanced | type: Scenario-based | exp: 1–2 years

Use **threads** (`ThreadPoolExecutor`, or `asyncio`) for I/O-bound work: calling REST APIs, downloading files, querying databases — the GIL is released while waiting. Use **processes** (`ProcessPoolExecutor`, `multiprocessing`) for CPU-bound Python work such as parsing or heavy transformations, because each process has its own interpreter and GIL. For very large data, use a distributed engine such as Spark instead.

## Practice

1. Change the example to 5 files. How long should it take?
2. Explain in one sentence why two threads adding to the same counter can give a wrong total.

## Summary

- A thread is the **unit of execution**; a process can have many.
- Threads **share memory**, so they are fast but need **locks**.
- In Python: **threads for I/O**, **processes for CPU**.
