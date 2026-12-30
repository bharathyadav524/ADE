---
id: c01-t021
title: "What is Multitasking?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-10
tags: [computer-science, operating-systems, what-is-multitasking]
objectives:
  - "Explain multitasking and time-sharing."
  - "Describe context switching and scheduling."
  - "Distinguish preemptive and cooperative multitasking."
prerequisites: [c01-t020]
related: [c01-t022]
glossary:
  - term: "Multitasking"
    definition: "The ability of an OS to run several tasks seemingly at the same time by rapidly switching the CPU between them."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-10
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is multitasking?**

## Technical Definition

**Multitasking** is the ability of an operating system to run **multiple processes or threads during the same period** by giving each one short **time slices** of the CPU and switching between them very quickly (**context switching**). On a single core this creates the *appearance* of simultaneous execution; on multiple cores some tasks really run in parallel.

## Simple Explanation

A teacher checks one student’s notebook for a few seconds, then the next, then the next, again and again. Every student feels attended to, even though the teacher handles one at a time. The CPU does the same with programs, switching hundreds of times per second.

## Why It Matters

You listen to music, run Excel and download files at the same time because of multitasking. On servers, one machine runs a database, an API and monitoring agents together. Too many busy tasks causes **CPU contention** — everything slows down.

## How It Works Internally

1. Each runnable task waits in the **ready queue**.
2. The **scheduler** picks one and runs it for a **time slice** (typically a few milliseconds).
3. A **timer interrupt** fires; the OS saves the task’s registers and program counter (its **context**).
4. The scheduler loads the next task’s context and runs it — a **context switch**.
5. Tasks waiting for I/O are not in the ready queue, so they use no CPU while waiting.

**Preemptive multitasking** (Windows, Linux, macOS): the OS can interrupt any task. **Cooperative multitasking** (very old systems, and Python’s `asyncio` inside one thread): tasks must give up control voluntarily.

## Visual Explanation

![Multitasking on one core vs multiprocessing on many cores](images/courses/c01/multitasking-vs-multiprocessing.svg "On one core, tasks take turns; on several cores, they truly run together")

## Real-World Example

On a 4-core laptop, Task Manager may show 300+ processes. Almost all are **waiting** (for input, network or timers), so they use no CPU. The few that are ready share the 4 cores through time slices. If one app uses 100% of a core in a loop, the others still run because the OS preempts it.

## Comparisons

| Multitasking | Multiprocessing |
|---|---|
| Many tasks share CPU time | Many CPUs/cores work at the same time |
| Possible on a single core | Needs multiple cores/CPUs |
| Concurrency (overlapping in time) | Parallelism (truly simultaneous) |

| Preemptive | Cooperative |
|---|---|
| OS forces switches with a timer | Task decides when to give up the CPU |
| One bad task cannot freeze the system | One bad task can block everyone |

## Common Mistakes

- **Thinking multitasking always means parallel execution.** On one core it is fast switching.
- **Ignoring context-switch cost.** Thousands of busy threads waste time switching.
- **Blocking the event loop in `asyncio`** with slow synchronous code — cooperative tasks then stop.

## Interview Questions

### Q: What is multitasking?
> level: Basic | type: Definition | exp: Fresher

Multitasking is the OS running several tasks during the same period by giving each a short time slice of the CPU and switching quickly between them. Users see many programs running at once.

### Q: What is a context switch?
> level: Intermediate | type: Internal working | exp: 1–2 years

It is the OS saving the state (registers, program counter, stack pointer) of the running task and loading the state of another so it can continue. It happens on timer interrupts, when a task blocks on I/O, or when a higher-priority task becomes ready. It has a cost, so excessive switching reduces throughput.

### Q: An API server with 2 cores slows down badly when 500 threads are busy. Why, and what would you change?
> level: Advanced | type: Troubleshooting | exp: 3–4 years

With far more runnable threads than cores, the CPU spends a growing share of time on context switching and threads wait long in the ready queue, so latency rises. Use a **bounded thread pool** sized to the workload, use **async I/O** for many concurrent waits, move CPU-heavy work to background workers, and scale out with more instances behind a load balancer.

## Practice

Draw the time slices for three tasks A, B, C on one core with a 10 ms slice for 60 ms.

## Summary

- Multitasking = **sharing CPU time** with fast **context switches**.
- Modern OSs use **preemptive** multitasking.
- **Concurrency** (multitasking) is not the same as **parallelism** (multiprocessing).
