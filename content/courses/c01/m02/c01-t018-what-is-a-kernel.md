---
id: c01-t018
title: "What is a Kernel?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-10
tags: [computer-science, operating-systems, what-is-a-kernel]
objectives:
  - "Explain what a kernel is and what it controls."
  - "Differentiate user mode and kernel mode."
  - "Compare monolithic and microkernel designs."
prerequisites: [c01-t017]
related: [c01-t019]
glossary:
  - term: "Kernel"
    definition: "The core of the operating system that runs with full hardware access and manages processes, memory, devices and system calls."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-10
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is a kernel?**

## Technical Definition

The **kernel** is the **core of the operating system**. It runs in **kernel mode** with full access to the hardware and is responsible for **process scheduling, memory management, device drivers, file systems, networking and handling system calls**. Applications run in **user mode** and must ask the kernel for these services.

## Simple Explanation

If the OS is a company, the kernel is the **control room**. Only the control room can open the safe (hardware). Workers (apps) send requests to it: “please give me memory”, “please read this file”. This protects the system — one buggy app cannot crash everything.

## Why It Matters

Containers (Docker) share the **host’s kernel**, which is why a Linux container needs a Linux kernel (on Windows, Docker Desktop runs a small Linux VM for this). Kernel features such as **cgroups** and **namespaces** are what make containers and Kubernetes resource limits work.

## How It Works Internally

1. An app calls a function such as `open("sales.csv")`.
2. The language runtime makes a **system call** (for example `openat` on Linux).
3. The CPU switches from **user mode** to **kernel mode**.
4. The kernel checks permissions, asks the file system and the disk driver, and gets a file handle.
5. The CPU switches back to user mode and returns the result to the app.

Main kernel parts: **scheduler, memory manager, virtual file system, device drivers, network stack, security**.

## Visual Explanation

![User mode and kernel mode](images/courses/c01/os-architecture.svg "Applications in user mode call the kernel through system calls; only the kernel talks to hardware")

## Real-World Example

When your Python script prints `Permission denied: '/var/log/app.log'`, the **kernel** refused the `open` system call because your user does not have write permission on that file. The app did not decide that — the kernel enforced it.

## Comparisons

| Monolithic kernel | Microkernel |
|---|---|
| Most services (drivers, file system, network) run inside the kernel | Only the minimum runs in the kernel; other services run in user space |
| Very fast (fewer mode switches) | More isolated: a crashing driver does not crash the kernel |
| Examples: Linux | Examples: QNX, MINIX; Windows NT and macOS use **hybrid** designs |

| Kernel mode | User mode |
|---|---|
| Full hardware access | Restricted access |
| A bug can crash the whole system | A bug crashes only that app |

## Common Mistakes

- **Using “kernel” and “OS” as the same thing.** The kernel is the core part of the OS.
- **Thinking containers have their own kernel.** They share the host kernel; VMs have their own.
- **Confusing the Jupyter “kernel” with the OS kernel.** A Jupyter kernel is just the process that runs your notebook code.

## Interview Questions

### Q: What is a kernel?
> level: Basic | type: Definition | exp: Fresher

The kernel is the core of the OS that runs with full hardware access. It schedules processes, manages memory, controls devices through drivers, manages file systems and networking, and handles system calls from applications.

### Q: What is the difference between user mode and kernel mode?
> level: Intermediate | type: Comparison | exp: 1–2 years

In kernel mode, code can execute any CPU instruction and access all memory and devices. In user mode, code is restricted and must use system calls to request privileged operations. This separation protects the system: an application crash does not bring down the kernel.

### Q: How do containers use the Linux kernel, and how is that different from a VM?
> level: Advanced | type: Architecture | exp: 3–4 years

Containers are isolated processes on a **shared host kernel**. The kernel uses **namespaces** to give each container its own view of processes, network and file system, and **cgroups** to limit CPU and memory. A VM runs a **full guest OS with its own kernel** on a hypervisor. So containers start faster and are lighter, while VMs give stronger isolation and can run a different OS kernel.

## Practice

1. Is a crash in a browser tab a user-mode or kernel-mode problem? Explain.
2. Why can a Linux container not run a Windows program directly?

## Summary

- The kernel is the **core** of the OS with **full hardware access**.
- Apps run in **user mode** and use **system calls**.
- Containers **share** the host kernel; VMs have **their own**.
