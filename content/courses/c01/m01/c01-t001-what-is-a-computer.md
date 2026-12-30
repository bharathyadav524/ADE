---
id: c01-t001
title: "What is a Computer?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, what-is-a-computer]
objectives:
  - "Define a computer using the input–process–output model."
  - "Name the four basic jobs every computer does."
  - "Give real examples of computers beyond laptops."
prerequisites: []
related: [c01-t002]
glossary:
  - term: "Computer"
    definition: "A programmable electronic machine that takes input, processes it by following stored instructions, stores data and produces output."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-09
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is a computer?**

## Technical Definition

A **computer** is a programmable electronic machine that **accepts input, processes data by following stored instructions (a program), stores data and results, and produces output**.

## Simple Explanation

A computer does four jobs again and again:

1. **Input** – it receives data (you type `25 + 15`).
2. **Process** – the CPU follows the program’s instructions (adds the numbers).
3. **Store** – it keeps data in memory (RAM) while working and in storage (SSD) for later.
4. **Output** – it shows the result (the screen displays `40`).

The key word is **programmable**: the same machine can be a calculator now and a video player a minute later, just by running a different program.

## Why It Matters

Every topic in this portal — Python, SQL, Spark, cloud, AI — runs on computers. When a data pipeline is slow or an AI model runs out of memory, the cause is almost always one of these four jobs: input (network/disk read), processing (CPU/GPU), storing (RAM/disk) or output (writing results).

## How It Works Internally

1. You open an app. The operating system loads the program from **storage** into **RAM**.
2. You give **input** with a keyboard, mouse, touch screen or network.
3. The **CPU** fetches the program’s instructions from RAM, one after another, and executes them.
4. Results are kept in **RAM** while the app runs, and saved to **storage** if you save a file.
5. The result goes to an **output** device: screen, speaker, printer or the network.

## Visual Explanation

![The input–processing–output model of a computer](images/courses/c01/computer-ipo.svg "Input → Processing (CPU + RAM) → Output, with storage for long-term data")

## Real-World Example

| Device | Input | Processing | Output |
|---|---|---|---|
| ATM | card, PIN, amount | checks balance with the bank server | cash, receipt |
| Smartphone | touch, camera, mic | runs apps on its processor | screen, sound |
| Cloud server | web requests | runs a Python API | JSON response |
| Smart watch | heart-rate sensor | calculates your heart rate | number on screen |

A laptop is a computer, but so are phones, ATMs, cars and the servers that run Azure and Databricks.

## Comparisons

| Computer | Simple calculator (non-programmable) |
|---|---|
| Runs any program you install | Does only fixed operations |
| Has memory and storage for programs and files | Very little or no general storage |
| Can connect to networks | Usually works alone |

## Common Mistakes

- **Thinking “computer” means only a desktop or laptop.** Phones, servers and embedded devices are computers too.
- **Mixing up memory and storage.** RAM is temporary working space; SSD/HDD keeps files after power off.
- **Saying the CPU “stores” files.** The CPU processes; storage stores.

## Interview Questions

### Q: What is a computer?
> level: Basic | type: Definition | exp: Fresher

A computer is a programmable electronic machine that takes **input**, **processes** it by following stored instructions, **stores** data and produces **output**. For example, when you type `25 + 15` into a calculator app, the keyboard gives input, the CPU adds the numbers using the program in RAM, and the screen shows `40`.

### Q: What does “programmable” mean, and why is it important?
> level: Intermediate | type: Conceptual | exp: Fresher

It means the machine’s behaviour is decided by software, not by fixed wiring. The same hardware can run a browser, a database or a machine learning model simply by loading a different program into memory. This is why one cloud server can serve many different workloads.

### Q: A data pipeline is slow. How can the input–process–store–output model help you find the cause?
> level: Advanced | type: Scenario-based | exp: 1–2 years

Check each stage separately: **input** (is reading from the source or network slow?), **processing** (is CPU usage at 100%?), **storing** (is RAM full, causing swapping, or is disk write speed the limit?) and **output** (is writing to the target slow?). Measuring each stage tells you whether to add CPU, memory, faster storage or more network bandwidth, instead of guessing.

## Practice

1. List the input, processing, storage and output for a **food delivery app** order.
2. Why can one computer play music and run Excel at the same time? (Hint: programs, RAM and the OS.)

## Summary

- A computer is a **programmable** machine: **input → process → store → output**.
- The **CPU** processes, **RAM** holds working data, **storage** keeps files, **I/O devices** connect it to people and networks.
- Phones, servers, ATMs and smart devices are all computers.
