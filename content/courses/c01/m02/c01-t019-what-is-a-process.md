---
id: c01-t019
title: "What is a Process?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-10
tags: [computer-science, operating-systems, what-is-a-process]
objectives:
  - "Define a process and its parts."
  - "Describe the five process states."
  - "Inspect processes with Python and OS tools."
prerequisites: [c01-t018]
related: [c01-t020]
glossary:
  - term: "Process"
    definition: "A running instance of a program, with its own process ID, memory space, resources and at least one thread."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-10
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is a process?**

## Technical Definition

A **process** is a **program in execution**. The OS gives each process a **process ID (PID)**, its own **virtual memory space** (code, data, heap, stack), **resources** such as open files and network connections, and at least one **thread** of execution. The OS tracks it in a **process control block (PCB)**.

## Simple Explanation

A **program** is a recipe written in a book (a file on disk). A **process** is someone **actually cooking** that recipe in the kitchen, using ingredients and utensils. Two people can cook the same recipe at the same time — two processes of the same program.

## Why It Matters

Every running thing is a process: your Python script, Spark executors, a database server, a FastAPI app. Monitoring, killing hung jobs, checking memory use and debugging *port already in use* all start with finding the right process.

## How It Works Internally

**Parts of a process in memory:**

| Part | Holds |
|---|---|
| Code (text) | the program’s instructions |
| Data | global variables |
| Heap | objects created at run time (Python lists, DataFrames) |
| Stack | function calls and local variables |

**States:** New → Ready → Running → Waiting (for I/O) → Ready … → Terminated. The **scheduler** moves processes between states many times per second.

## Visual Explanation

![The five process states](images/courses/c01/process-states.svg "New, Ready, Running, Waiting and Terminated")

## Practical Implementation

```python
import os
import subprocess, sys

print("My PID:", os.getpid())
print("Parent PID:", os.getppid())

# Start a second process: a new Python interpreter
result = subprocess.run([sys.executable, "-c", "print(6 * 7)"], capture_output=True, text=True)
print("Child process printed:", result.stdout.strip())
print("Child exit code:", result.returncode)
```

## Expected Output

```output
My PID: 18452
Parent PID: 9920
Child process printed: 42
Child exit code: 0
```

The PIDs will differ on your machine. The child output (`42`) and exit code (`0` = success) are always the same.

**Useful commands:** Windows – Task Manager or `Get-Process python`; Linux – `ps aux | grep python`, `top`, and `kill <PID>`.

## Comparisons

| Program | Process |
|---|---|
| Passive file on disk | Active, running in memory |
| One copy | Many processes from one program |
| No PID | Has a PID and state |

## Common Mistakes

- **Closing a terminal and expecting a job to keep running.** Child processes may stop with it; use a scheduler or service.
- **Killing the wrong PID.** Always check the command line before `kill -9`.
- **Ignoring exit codes.** A non-zero exit code means failure; pipelines should check it.

## Interview Questions

### Q: What is a process?
> level: Basic | type: Definition | exp: Fresher

A process is a running instance of a program. The OS gives it a PID, its own memory space (code, data, heap, stack), resources such as open files, and at least one thread. It moves through states such as ready, running and waiting.

### Q: What are the process states?
> level: Intermediate | type: Internal working | exp: Fresher

New (being created), Ready (waiting for a CPU), Running (executing on a core), Waiting/Blocked (waiting for I/O or an event) and Terminated (finished). The scheduler moves processes between Ready and Running; I/O moves them to Waiting and back to Ready.

### Q: A scheduled Python job sometimes hangs forever. How would you investigate at the process level?
> level: Advanced | type: Troubleshooting | exp: 1–2 years

Find the process (`ps`/Task Manager) and check its state and CPU use. 0% CPU usually means it is **waiting** — on a network call, database lock or input — while 100% suggests an infinite loop. Check logs, add **timeouts** to network and database calls, and make the scheduler enforce a maximum run time. Use `py-spy dump --pid <PID>` to see where Python is stuck.

## Practice

1. Run the example. Change `6 * 7` to `"hello".upper()`. What is printed?
2. Open Task Manager and find the PID of your browser.

## Summary

- A process = **program in execution** with **PID, memory, resources, threads**.
- States: **New, Ready, Running, Waiting, Terminated**.
- Exit code **0 = success**; check it in pipelines.
