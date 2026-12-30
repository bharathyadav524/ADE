---
id: c01-t004
title: "What are the Types of Software?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, what-are-the-types-of-software]
objectives:
  - "Classify software as system, application or programming software."
  - "Give real examples of each type."
  - "Know where drivers, firmware and utilities fit."
prerequisites: [c01-t003]
related: [c01-t005]
glossary:
  - term: "System software"
    definition: "Software that manages the hardware and provides a platform for other programs, such as the operating system, drivers and firmware."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-09
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What are the types of software?**

## Technical Definition

Software is usually grouped into three main types:

1. **System software** – manages hardware and provides a platform: operating systems, device drivers, firmware and utilities.
2. **Application software** – helps users do tasks: browsers, Excel, Teams, Power BI.
3. **Programming (development) software** – helps developers build software: compilers, interpreters, IDEs, Git.

## Simple Explanation

Think of a restaurant:

- **System software** is the kitchen and staff that keep everything running (you rarely see it).
- **Application software** is the food you order (what you actually use).
- **Programming software** is the chef’s tools (used to make new dishes).

## Why It Matters

In real jobs you work with all three: you write code with **programming software** (VS Code, Python), run it on **system software** (Linux, Windows, Docker), and build **applications** (APIs, dashboards, pipelines). Knowing the type tells you who maintains it and how it is updated.

## How It Works Internally

| Type | Examples | Who uses it | Runs where |
|---|---|---|---|
| Operating system | Windows, Linux, macOS, Android | everyone (indirectly) | directly on hardware |
| Device driver | NVIDIA GPU driver, Wi-Fi driver | the OS | inside or next to the OS kernel |
| Firmware | BIOS/UEFI, SSD controller firmware | the hardware | on chips on the device |
| Utility | antivirus, backup, disk cleanup | admins and users | on the OS |
| Application | Chrome, Excel, Teams, Power BI | end users | on the OS |
| Programming | Python, Java compiler, VS Code, Git | developers | on the OS |

## Visual Explanation

![Software layers from the user down to the hardware](images/courses/c01/software-layers.svg "Application software sits on the OS; drivers and firmware sit closest to the hardware")

## Real-World Example

When you open a Power BI report on your laptop:

- **Application:** Power BI Desktop shows the report.
- **Programming software** was used by Microsoft to build Power BI, and by you if you wrote DAX or Python visuals.
- **System software:** Windows manages memory and files; the **graphics driver** draws charts on screen; **firmware** started the laptop.

## Comparisons

| System software | Application software |
|---|---|
| Runs in the background | Used directly by people |
| Needed for the computer to work | Installed for a specific task |
| Example: Windows, drivers | Example: Excel, Chrome |

## Common Mistakes

- **Calling Python “application software”.** It is programming software (a language runtime/interpreter).
- **Forgetting firmware.** It is software, even though it is stored on a chip.
- **Treating drivers as optional.** Without the right driver, hardware such as a GPU cannot be used properly.

## Interview Questions

### Q: What are the main types of software?
> level: Basic | type: Definition | exp: Fresher

System software (OS, drivers, firmware, utilities), application software (Chrome, Excel, Teams) and programming software (compilers, interpreters, IDEs such as VS Code, version control such as Git).

### Q: Is a device driver system software? Why?
> level: Intermediate | type: Conceptual | exp: Fresher

Yes. A driver lets the operating system control a specific hardware device, such as a printer or GPU. It is not used directly by people; it provides a service to the OS, so it is system software.

### Q: Your team’s GPU training job cannot see the GPU on a new VM. What software would you check?
> level: Advanced | type: Troubleshooting | exp: 3–4 years

Check the **system software** chain: the GPU **driver** is installed and matches the hardware, the **CUDA toolkit/runtime** version matches the driver, and the ML framework (for example PyTorch) was built for that CUDA version. Tools such as `nvidia-smi` confirm whether the driver sees the GPU. Most “GPU not found” problems are driver or version mismatches, not hardware faults.

## Practice

Classify each: **Linux, Git, Teams, Wi-Fi driver, UEFI, VS Code, antivirus.**

## Summary

- **System software** runs the computer; **application software** serves users; **programming software** builds software.
- Drivers and firmware are system software that sit closest to the hardware.
- Real projects use all three types together.
