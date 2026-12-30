---
id: c01-t003
title: "What is Software?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, what-is-software]
objectives:
  - "Define software and how it differs from hardware."
  - "Explain how a program becomes instructions the CPU runs."
  - "Place software in layers from apps down to firmware."
prerequisites: [c01-t002]
related: [c01-t004]
glossary:
  - term: "Software"
    definition: "A set of programs (instructions) and data that tell the hardware what to do."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-09
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is software?**

## Technical Definition

**Software** is a collection of **programs, data and documentation** that instruct the hardware what to do. A program is a sequence of instructions that the CPU executes (directly as machine code, or through an interpreter or runtime).

## Simple Explanation

Hardware is the body; software is the set of instructions. A phone without software is just glass and metal. Install WhatsApp (software) and the same hardware becomes a messaging device.

Software lives as **files** in storage. When you open it, the operating system copies it into **RAM**, and the **CPU** runs its instructions.

## Why It Matters

Everything you build as a data or AI engineer is software: Python scripts, SQL queries, ADF pipelines, APIs and ML models. Understanding that software is *instructions running on limited hardware* helps you write programs that are fast, correct and cheap to run.

## How It Works Internally

1. A developer writes **source code** (for example Python).
2. The code is **compiled** to machine code (C, Go) or **interpreted/run by a runtime** (Python, Java).
3. The program is installed as files on **storage**.
4. When started, the **OS** loads it into **RAM** and creates a **process**.
5. The **CPU** executes the instructions; the program asks the OS for files, network and screen access.

## Visual Explanation

![Software layers from the user down to the hardware](images/courses/c01/software-layers.svg "Applications run on the operating system, which uses drivers and firmware to control hardware")

## Practical Implementation

A tiny program and what the computer does with it:

```python
price = 250
quantity = 3
total = price * quantity
print("Total:", total)
```

## Expected Output

```output
Total: 750
```

Python (software) is loaded into RAM, reads this script, and turns each line into work for the CPU: store `250`, store `3`, multiply, then ask the OS to print text on the screen.

## Comparisons

| Software | Hardware |
|---|---|
| Instructions and data | Physical components |
| Can be copied and updated instantly | Must be manufactured and replaced |
| Can have bugs | Can have physical faults |
| Examples: Windows, Chrome, Python | Examples: CPU, RAM, SSD |

## Common Mistakes

- **Thinking software is only apps.** Operating systems, drivers and firmware are software too.
- **Believing an installed program is always running.** It runs only after it is loaded into RAM as a process.
- **Confusing a program with a process.** The program is the file; the process is the running copy.

## Interview Questions

### Q: What is software?
> level: Basic | type: Definition | exp: Fresher

Software is a set of programs and data that tell the hardware what to do. It is stored as files, loaded into RAM when you run it, and executed by the CPU. Examples are Windows (system software), Chrome (application software) and Python (programming software).

### Q: What is the difference between a program and a process?
> level: Intermediate | type: Comparison | exp: Fresher

A **program** is a passive file on storage, such as `python.exe`. A **process** is a running instance of that program in RAM, with its own memory, process ID and state. You can run the same program as several processes at once — for example three Chrome windows.

### Q: Your Python script works on your laptop but fails on a server. Which software layers would you check?
> level: Advanced | type: Troubleshooting | exp: 1–2 years

Check the layers from top to bottom: the **application** (code and configuration), its **dependencies** (library versions), the **runtime** (Python version), the **operating system** (Windows vs Linux paths, file permissions, environment variables), and **drivers** if hardware such as a GPU is involved. Most “works on my machine” problems come from different library versions, missing environment variables or OS differences, which is why teams use virtual environments and containers.

## Practice

1. Run the Python example with `price = 120` and `quantity = 5`. What output do you expect before you run it?
2. Name one piece of system software and one piece of application software you used today.

## Summary

- Software = **instructions + data** that control hardware.
- Programs are files; when they run, they become **processes** in RAM, executed by the CPU.
- Software comes in layers: **applications → OS → drivers → firmware → hardware**.
