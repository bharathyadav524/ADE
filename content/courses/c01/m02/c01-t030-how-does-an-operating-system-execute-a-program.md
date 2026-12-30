---
id: c01-t030
title: "How Does an Operating System Execute a Program?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-10
tags: [computer-science, operating-systems, how-does-an-operating-system-execute-a-program]
objectives:
  - "Trace every step from typing a command to the program exiting."
  - "Explain loading, process creation, scheduling and exit codes."
  - "Use exit codes in scripts and pipelines."
prerequisites: [c01-t029]
related: [c01-t031]
glossary:
  - term: "Exit code"
    definition: "A number a process returns to the OS when it ends; 0 means success and any other value means an error."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-10
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**How does an operating system execute a program?**

## Technical Definition

To execute a program, the OS **creates a process**, **loads the program’s code and required libraries into memory**, sets up its **stack, heap and main thread**, and **schedules** it on a CPU core. While it runs, the program uses **system calls** for files, memory and network. When it finishes, it returns an **exit code**, and the OS **releases its resources**.

## Simple Explanation

Running `python sales.py` is like a theatre show:

1. The **shell** (stage manager) reads your request and finds the actor (`python`).
2. The **OS** gives the actor a dressing room (memory) and an ID badge (PID).
3. The script (code) is brought from storage to the stage (RAM).
4. When the stage (CPU) is free, the actor performs.
5. At the end, the actor reports “all good” (exit code 0) or “something went wrong” (non-zero), and the room is cleaned.

## Why It Matters

Pipelines, schedulers and CI/CD decide what to do next based on **exit codes**. Understanding the steps also explains errors such as *command not found* (PATH), *DLL/library not found* (loading), *permission denied* (security) and *killed* (out of memory).

## How It Works Internally

1. **Shell parses** the command and arguments, and finds the executable using **PATH**.
2. **Process creation:** Windows uses `CreateProcess`; Linux uses `fork()` then `exec()`. The OS assigns a **PID** and a virtual address space.
3. **Loading:** the loader maps the executable and its shared libraries (`.dll` / `.so`) into memory; pages are loaded lazily on first use.
4. **Set-up:** stack, heap, environment variables and command-line arguments are prepared; the **main thread** is created.
5. **Scheduling:** the process becomes **Ready**; the scheduler runs it on a core.
6. **Running:** the CPU executes instructions; for Python, `python.exe` reads `sales.py`, compiles it to **bytecode** and the interpreter executes it.
7. **Exit:** the program returns an exit code; the OS closes files, frees memory and tells the parent (the shell).

## Visual Explanation

![The six steps of running a program](images/courses/c01/program-execution.svg "Shell → create process → load → schedule → run → exit")

## Practical Implementation

A script that reports success or failure with an exit code:

```python
# check_file.py
import sys
from pathlib import Path

path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("sales.csv")
if not path.exists():
    print(f"ERROR: {path} not found", file=sys.stderr)
    sys.exit(2)                      # non-zero = failure
print(f"OK: {path} has {path.stat().st_size} bytes")
sys.exit(0)                          # 0 = success
```

Run it in PowerShell with a missing file:

```powershell
python check_file.py missing.csv
$LASTEXITCODE
```

## Expected Output

```output
ERROR: missing.csv not found
2
```

A scheduler or CI pipeline sees exit code `2` and marks the step as **failed**. In Bash, use `echo $?` instead of `$LASTEXITCODE`.

## Comparisons

| Compiled program (C, Go) | Interpreted program (Python) |
|---|---|
| OS loads machine code directly | OS loads the interpreter (`python.exe`), which reads your script |
| Fast start, no runtime needed | Needs the right Python version and libraries installed |

| Exit code 0 | Non-zero exit code |
|---|---|
| Success | Failure (meaning chosen by the program) |
| Pipeline continues | Pipeline stops or retries |

## Common Mistakes

- **Catching every exception and exiting with 0** — the scheduler thinks the job succeeded.
- **Printing errors to stdout only.** Use stderr for errors so logs are clear.
- **Different Python on the server** — the right interpreter is not first in PATH; use virtual environments or containers.

## Interview Questions

### Q: What happens when you run a program?
> level: Basic | type: Internal working | exp: Fresher

The shell finds the executable using PATH, the OS creates a process with a PID and memory space, loads the code and libraries into RAM, creates the main thread and schedules it on a CPU. The program runs, using system calls for I/O, and finally exits with an exit code while the OS frees its resources.

### Q: What is the difference between fork() and exec() in Linux?
> level: Intermediate | type: Internal working | exp: 1–2 years

`fork()` creates a new child process as a copy of the parent (using copy-on-write memory). `exec()` replaces the current process’s program with a new one. A shell typically forks a child and the child calls exec to run the command, while the parent waits for the exit code.

### Q: A Python job fails in Airflow, but the task shows “success”. What is wrong?
> level: Advanced | type: Troubleshooting | exp: 3–4 years

The job probably catches the exception (or logs it) and still exits with code 0, or a wrapper script ignores the Python exit code (for example running more commands after it without `set -e`). The scheduler relies on the exit code. Let exceptions propagate or call `sys.exit(1)` on failure, use `set -euo pipefail` in shell wrappers, and verify by checking the exit code manually.

## Practice

1. Run `check_file.py` with an existing file. What exit code do you get?
2. Change the error exit code to 3 and check `$LASTEXITCODE` again.

## Summary

- Running a program: **find (PATH) → create process → load → schedule → run → exit**.
- Python scripts run inside the **interpreter process**.
- **Exit code 0 = success**; pipelines depend on it.
