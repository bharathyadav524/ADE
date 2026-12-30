---
id: c01-t016
title: "What is an Operating System?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-10
tags: [computer-science, operating-systems, what-is-an-operating-system]
objectives:
  - "Explain the operating system as a resource manager."
  - "Describe the boot process from power-on to login."
  - "Know the six core OS services."
prerequisites: [c01-t015]
related: [c01-t017]
glossary:
  - term: "Operating system"
    definition: "System software that manages CPU, memory, storage, devices and security, and provides services to applications."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-10
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is an operating system, and what does it actually do?**

## Technical Definition

An **operating system (OS)** is system software that **manages the computer’s resources** — CPU time, memory, storage, devices and network — and offers **services** to applications through **system calls**. It also protects programs from each other and enforces security. Examples: **Windows, Linux, macOS, Android, iOS**.

## Simple Explanation

Think of the OS as the **manager of a busy office**:

| Office manager… | Operating system… |
|---|---|
| decides who uses the meeting room next | decides which program uses the CPU next (**scheduling**) |
| gives each person a desk | gives each program its own memory (**memory management**) |
| runs the filing cabinets | organises files and folders (**file system**) |
| controls the printers and phones | controls disks, GPU, network (**device drivers**) |
| checks ID cards at the door | checks users and permissions (**security**) |
| answers staff requests | answers program requests (**system calls**) |

Programs never touch the hardware directly. They **ask the OS**, and the OS does it safely.

## Why It Matters

Every data and AI tool runs on an OS: Databricks clusters, Docker containers and most Azure VMs run **Linux**; your laptop probably runs **Windows**. Problems such as *permission denied*, *file not found*, *out of memory* and *port already in use* are OS messages. Understanding the OS makes them easy to fix.

## How It Works Internally

**From power button to login screen (boot process):**

1. **Firmware (UEFI/BIOS)** runs a self-test (POST) and finds the boot disk.
2. The **boot loader** (Windows Boot Manager, GRUB on Linux) loads the **kernel** into RAM.
3. The **kernel** starts: it detects hardware, loads drivers and mounts the file system.
4. The first user-space process starts (`systemd` on Linux, `smss.exe`/services on Windows).
5. System services start (networking, logging, update service).
6. The **login screen** or shell appears. Now applications can run.

After boot, applications run in **user mode** and use **system calls** whenever they need the kernel (open a file, allocate memory, send network data).

## Visual Explanation

![Operating system architecture with user mode and kernel mode](images/courses/c01/os-architecture.svg "Applications run in user mode and ask the kernel for resources through system calls")

## Practical Implementation

Ask the OS about itself from Python:

```python
import os, platform

print("System :", platform.system())
print("Release:", platform.release())
print("Process ID of this script:", os.getpid())
print("Logical CPUs:", os.cpu_count())
```

## Expected Output

```output
System : Windows
Release: 11
Process ID of this script: 18452
Logical CPUs: 8
```

Your values will differ. The **process ID** changes every time you run the script, because the OS creates a new process each time.

## Comparisons

| Kernel | Operating system |
|---|---|
| The core that runs with full hardware access | Kernel + system services + tools + user interface |
| Schedules processes, manages memory, drivers | Also includes shell, file explorer, settings, utilities |
| Example: Linux kernel | Example: Ubuntu (Linux kernel + GNU tools + desktop) |

## Common Mistakes

- **Saying the OS is “the desktop”.** Servers often have no desktop at all; the OS is still running.
- **Thinking apps talk to hardware directly.** They go through system calls and drivers.
- **Ignoring OS differences** between your laptop (Windows) and production (Linux).

## Interview Questions

### Q: What are the main functions of an operating system?
> level: Basic | type: Definition | exp: Fresher

Process management (create, schedule and stop programs), memory management (give each process memory, virtual memory), file system management, device management through drivers, security and access control, and providing a user interface (shell or GUI). Applications use these services through system calls.

### Q: Explain the boot process.
> level: Intermediate | type: Internal working | exp: Fresher

Firmware (UEFI/BIOS) runs POST and finds the boot device; the boot loader loads the kernel into RAM; the kernel initialises hardware, loads drivers and mounts the root file system; it starts the first user process (for example systemd), which starts services; finally the login prompt or desktop appears.

### Q: A Linux VM is slow. Which OS-level checks would you do first?
> level: Advanced | type: Troubleshooting | exp: 1–2 years

Check **CPU** (`top`/`htop`: load average and which process is busy), **memory** (`free -h`: is swap being used heavily?), **disk** (`df -h` for full disks, `iostat` for slow I/O) and **network** (`ss -tulpn`, latency). Also check logs (`journalctl`, `/var/log`). This shows whether the bottleneck is CPU, memory, disk or network before you resize the VM.

## Practice

1. Run the Python example twice. Why does the process ID change?
2. Write the six boot steps in your own words without looking.

## Summary

- The OS is the **resource manager**: CPU, memory, files, devices, security.
- Apps run in **user mode** and request services through **system calls**.
- Boot: **firmware → boot loader → kernel → services → login**.
