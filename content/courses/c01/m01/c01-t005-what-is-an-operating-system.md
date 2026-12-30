---
id: c01-t005
title: "What is an Operating System?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, what-is-an-operating-system]
objectives:
  - "Explain what an operating system does."
  - "List its core responsibilities: processes, memory, files, devices, security."
  - "Check basic OS information with Python."
prerequisites: [c01-t004]
related: [c01-t006]
glossary:
  - term: "Operating system (OS)"
    definition: "System software that manages hardware resources and provides services such as processes, memory, files, devices and security to applications."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-09
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is an operating system?**

## Technical Definition

An **operating system (OS)** is system software that **manages the computer’s hardware resources** and **provides common services** to applications: running processes, managing memory, storing files, controlling devices and enforcing security. Its core part is the **kernel**.

## Simple Explanation

The OS is the **manager** of the computer. Apps do not talk to the hardware directly. They ask the OS:

- “Please save this file.” → OS writes it to the SSD.
- “I need more memory.” → OS gives RAM to the app.
- “Show this on screen.” → OS uses the display driver.

Examples: **Windows, Linux, macOS, Android, iOS**. Most cloud servers and Docker containers run **Linux**.

## Why It Matters

Data and AI work happens on operating systems: Databricks and most Kubernetes clusters run on Linux, and your laptop may run Windows. File paths, permissions, environment variables and installed tools all depend on the OS. Many deployment errors are OS differences.

## How It Works Internally

1. **Boot:** firmware loads the OS kernel from storage into RAM.
2. **Process management:** the kernel creates processes and schedules which one uses the CPU and when.
3. **Memory management:** it gives each process its own memory space and uses virtual memory when RAM is full.
4. **File system:** it organises data on disk as files and folders.
5. **Device management:** drivers let it control the keyboard, disk, GPU and network.
6. **Security:** it checks users, passwords and file permissions.

## Visual Explanation

![The OS sits between applications and hardware](images/courses/c01/software-layers.svg "Applications ask the operating system for resources; the OS controls the hardware through drivers")

## Practical Implementation

Check which OS your Python code is running on:

```python
import os
import platform

print("OS:", platform.system())
print("CPU cores:", os.cpu_count())
print("Path separator:", repr(os.sep))
```

## Expected Output

```output
OS: Windows
CPU cores: 8
Path separator: '\\'
```

Your output depends on your machine. On Linux you would see `OS: Linux` and `Path separator: '/'`. This is why code should build paths with `os.path.join()` or `pathlib` instead of typing `\` or `/` by hand.

## Comparisons

| Windows | Linux |
|---|---|
| Most common on office laptops | Most common on servers, cloud and containers |
| Paths like `C:\data\file.csv` | Paths like `/home/user/data/file.csv` |
| Case-insensitive file names by default | Case-sensitive file names |
| PowerShell, CMD | Bash shell |

## Common Mistakes

- **Hard-coding Windows paths** in code that will run on Linux in the cloud.
- **Thinking the OS is the same as the desktop/GUI.** The GUI is one part; servers often run Linux with no GUI at all.
- **Ignoring file name case.** `Data.csv` and `data.csv` are different files on Linux.

## Interview Questions

### Q: What is an operating system?
> level: Basic | type: Definition | exp: Fresher

An operating system is system software that manages hardware and provides services to applications. It manages processes (CPU time), memory, files, devices and security. Examples: Windows, Linux, macOS, Android.

### Q: What is the kernel?
> level: Intermediate | type: Internal working | exp: Fresher

The kernel is the core of the OS that runs with full access to the hardware. It schedules processes, manages memory, handles system calls from applications and talks to devices through drivers. Applications run in a restricted “user mode” and must ask the kernel for privileged operations.

### Q: A script reads `data\input.csv` on your laptop but fails in a Linux container. Why, and how do you fix it?
> level: Advanced | type: Troubleshooting | exp: 1–2 years

Linux uses `/` as the path separator and is case-sensitive, so a Windows-style path with `\` (or a file name with different capital letters) will not be found. Build paths with `pathlib.Path("data") / "input.csv"`, keep file names consistent in case, and read locations from configuration or environment variables rather than hard-coding them.

## Practice

1. Run the Python example. Write down your OS, number of cores and path separator.
2. Rewrite `"data\\input.csv"` using `pathlib` so it works on both Windows and Linux.

## Summary

- The OS **manages hardware** and gives apps **processes, memory, files, devices and security**.
- The **kernel** is its core; apps ask it for resources through system calls.
- Most cloud and container workloads run on **Linux** — write OS-independent code.
