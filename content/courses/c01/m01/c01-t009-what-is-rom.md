---
id: c01-t009
title: "What is ROM?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, what-is-rom]
objectives:
  - "Explain ROM and its role in starting a computer."
  - "Compare ROM with RAM."
  - "Know why modern firmware chips can be updated."
prerequisites: [c01-t008]
related: [c01-t010]
glossary:
  - term: "ROM"
    definition: "Read-Only Memory: non-volatile memory that stores firmware, such as the BIOS/UEFI that starts the computer."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-09
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is ROM?**

## Technical Definition

**ROM (Read-Only Memory)** is **non-volatile** memory used to store **firmware** — permanent low-level software such as the **BIOS/UEFI** that starts the computer. In modern computers this “ROM” is usually **flash memory (EEPROM)**, so it is mostly read but can be updated with special firmware updates.

## Simple Explanation

When you press the power button, RAM is empty, so the computer needs instructions from somewhere that **never forgets**. That place is ROM. It holds the startup program that checks the hardware and then loads the operating system from the SSD.

## Why It Matters

Firmware updates (BIOS/UEFI, SSD firmware, network card firmware) fix security issues and hardware bugs. In enterprise IT, keeping firmware updated is part of patch management, just like Windows updates.

## How It Works Internally

1. You press power; the CPU starts executing code at a fixed address that points to the firmware in ROM/flash.
2. The firmware runs the **POST** (power-on self-test) to check CPU, RAM and devices.
3. It finds a bootable drive and loads the **boot loader**.
4. The boot loader loads the OS kernel into **RAM**, and the OS takes over.

## Visual Explanation

![RAM compared with ROM](images/courses/c01/ram-vs-rom.svg "RAM is temporary working memory; ROM keeps the startup firmware without power")

## Real-World Example

When a laptop shows the manufacturer logo before Windows starts, that is the **UEFI firmware** stored in the flash chip on the motherboard. If you press a key such as F2 or Del during that moment, you open the firmware setup to change boot order or enable virtualisation.

## Comparisons

| RAM | ROM |
|---|---|
| Read and write all the time | Mostly read; updated only by firmware updates |
| Volatile | Non-volatile |
| Holds running apps and data | Holds firmware (BIOS/UEFI) |
| Large (GBs) | Small (typically MBs) |

Types of ROM: **PROM** (written once), **EPROM** (erased with UV light), **EEPROM / flash** (erased and rewritten electrically — used today).

## Common Mistakes

- **Saying ROM can never change.** Modern firmware lives in flash and can be updated.
- **Calling phone storage “ROM”.** Phone ads often say “128 GB ROM”, but that is flash **storage**, not firmware ROM.
- **Interrupting a firmware update.** Losing power during an update can leave the device unable to start.

## Interview Questions

### Q: What is ROM?
> level: Basic | type: Definition | exp: Fresher

ROM is non-volatile memory that stores firmware such as BIOS/UEFI. It keeps its data without power, so the computer can run startup instructions before the operating system is loaded into RAM.

### Q: What is the difference between RAM and ROM?
> level: Intermediate | type: Comparison | exp: Fresher

RAM is volatile, fast, read-write memory used for running programs. ROM is non-volatile memory for firmware that is mainly read and changed only through firmware updates. RAM is measured in GB; firmware ROM is usually only a few MB.

### Q: What role does firmware play when a server boots, and why should it be patched?
> level: Advanced | type: Production engineering | exp: 3–4 years

Firmware initialises the hardware, runs POST, and hands control to the boot loader and OS. Because it runs before the OS and with full hardware access, vulnerabilities in firmware are serious. Vendors release firmware updates for security fixes and hardware compatibility, so they should be part of regular patching, tested first and applied with a stable power supply.

## Practice

Explain to a friend why a computer needs ROM even though it already has RAM.

## Summary

- ROM is **non-volatile** memory for **firmware** (BIOS/UEFI).
- Firmware starts the computer and loads the OS into RAM.
- Modern ROM is **flash**, so firmware can be updated.
