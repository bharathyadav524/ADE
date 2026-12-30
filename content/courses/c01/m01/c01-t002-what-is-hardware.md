---
id: c01-t002
title: "What is Hardware?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, what-is-hardware]
objectives:
  - "Explain what hardware is and name its main parts."
  - "Describe what each part on the motherboard does."
  - "Relate hardware choices to real workloads."
prerequisites: [c01-t001]
related: [c01-t003]
glossary:
  - term: "Hardware"
    definition: "The physical parts of a computer that you can touch, such as the CPU, RAM, storage, motherboard and I/O devices."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-09
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is hardware?**

## Technical Definition

**Hardware** is the set of **physical components** of a computer system — the CPU, memory, storage, motherboard, power supply, graphics card and input/output devices. Software runs **on** hardware.

## Simple Explanation

If you can touch it, it is hardware. The keyboard, the screen and the chips inside the laptop are hardware. The apps you install are software.

| Part | Job in one line |
|---|---|
| **CPU** | Runs program instructions (the “brain”). |
| **RAM** | Fast, temporary working memory for running apps. |
| **Storage (SSD/HDD)** | Keeps files and apps even when power is off. |
| **Motherboard** | The main circuit board that connects every part. |
| **GPU** | Draws graphics; also speeds up AI training. |
| **Power supply (PSU)** | Converts wall AC power to the DC power the parts need. |
| **I/O devices** | Keyboard, mouse, monitor, speakers, network card. |

## Why It Matters

Hardware sets the limits. A Spark job with 8 GB RAM per executor cannot hold 20 GB of data in memory; a deep learning model trains far faster on a GPU than on a CPU. In the cloud, choosing a **VM size** is really choosing hardware: cores, RAM, disk and network.

## How It Works Internally

1. The **PSU** powers the motherboard and every component.
2. The **firmware (BIOS/UEFI)** on the motherboard checks the hardware and starts the operating system from storage.
3. The OS loads programs into **RAM**.
4. The **CPU** reads instructions and data from RAM, processes them, and sends results back.
5. **I/O controllers** (USB, display, network) move data between the computer and the outside world.

## Visual Explanation

![Main hardware parts on a desktop motherboard](images/courses/c01/hardware-parts.svg "The motherboard connects the CPU, RAM, SSD, GPU, power supply and ports")

## Real-World Example

**Choosing an Azure VM for a data job.** A job that reads 50 GB of CSV files and aggregates them needs:

- enough **CPU cores** to process files in parallel,
- enough **RAM** to hold intermediate results,
- fast **disk/network** to read the files.

If the job is slow and CPU is at 100%, choose a VM with more cores. If RAM is full and the job crashes with *out of memory*, choose more RAM.

## Comparisons

| Hardware | Software |
|---|---|
| Physical, you can touch it | Instructions and data, you cannot touch it |
| Wears out over time | Does not wear out, but can have bugs |
| Upgraded by replacing parts | Upgraded by installing updates |
| Example: RAM stick, SSD | Example: Windows, Python, Excel |

## Common Mistakes

- **Calling the whole computer box “the CPU”.** The CPU is one chip inside the box.
- **Thinking more RAM makes everything faster.** It helps only when RAM was the bottleneck.
- **Ignoring storage speed.** An old HDD can make a powerful PC feel slow.

## Interview Questions

### Q: What is hardware? Give examples.
> level: Basic | type: Definition | exp: Fresher

Hardware is the physical part of a computer. Examples: CPU (processing), RAM (temporary memory), SSD/HDD (permanent storage), motherboard (connects parts), GPU (graphics and parallel computing), power supply, and I/O devices such as keyboard, monitor and network card.

### Q: What is the role of the motherboard?
> level: Intermediate | type: Internal working | exp: Fresher

The motherboard is the main circuit board. It holds the CPU socket and RAM slots, provides PCIe and M.2 slots for GPUs and SSDs, contains the chipset and firmware (BIOS/UEFI), and carries power and data between all components.

### Q: A Spark executor keeps failing with out-of-memory errors. Is this a hardware or software problem?
> level: Advanced | type: Troubleshooting | exp: 3–4 years

It can be both. The **hardware** limit is the RAM available to the executor. But the **software** configuration (executor memory setting, partition size, data skew, caching too much data) decides how that RAM is used. First fix the software side — more partitions, handle skew, avoid unnecessary caching — and increase executor/VM memory only if the workload genuinely needs it.

## Practice

1. Open **Task Manager → Performance** (Windows) and note your CPU, RAM and disk. Which one is busiest while you browse?
2. Match each part to its job: GPU, PSU, SSD, RAM.

## Summary

- Hardware = the **physical** parts: CPU, RAM, storage, motherboard, GPU, PSU, I/O devices.
- The **motherboard** connects everything; the **firmware** starts the system.
- Hardware sets performance limits; in the cloud you choose hardware through **VM sizes**.
