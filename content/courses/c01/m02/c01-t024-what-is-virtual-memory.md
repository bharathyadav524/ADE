---
id: c01-t024
title: "What is Virtual Memory?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-10
tags: [computer-science, operating-systems, what-is-virtual-memory]
objectives:
  - "Explain virtual memory and paging."
  - "Describe page faults and thrashing."
  - "Relate virtual memory to real performance problems."
prerequisites: [c01-t023]
related: [c01-t025]
glossary:
  - term: "Virtual memory"
    definition: "A technique that gives each process its own large address space, mapped by the OS to physical RAM or disk in fixed-size pages."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-10
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is virtual memory?**

## Technical Definition

**Virtual memory** gives every process its **own private address space**, independent of how much physical RAM exists. The OS divides memory into **pages** (commonly 4 KB) and uses **page tables** to map each virtual page to a physical **frame** in RAM — or to a location on disk (**page file / swap**). The CPU’s **MMU** translates addresses on every memory access.

## Simple Explanation

Each process gets a **notebook with numbered pages**. It thinks all pages are on its desk. In reality, the OS keeps only the pages in use on the desk (RAM) and the rest in a cupboard (disk). If the process opens a page in the cupboard, the OS fetches it — this is a **page fault**.

## Why It Matters

Virtual memory is why you can open more apps than your RAM strictly fits, and why one app cannot read another’s memory. It is also why a computer becomes extremely slow when RAM is full: it starts **thrashing** — constantly moving pages between RAM and disk.

## How It Works Internally

1. The process uses a virtual address, for example in page 0.
2. The MMU looks it up in the page table (with a fast cache called the **TLB**).
3. **Page in RAM** → the access continues immediately.
4. **Page not in RAM** → **page fault**: the OS finds a free frame (or evicts an old page to disk), loads the page, updates the table and resumes the process.
5. If the working sets of all processes do not fit in RAM, page faults happen constantly → **thrashing**.

## Visual Explanation

![Virtual pages mapped to RAM frames and disk](images/courses/c01/virtual-memory.svg "Pages 0 and 1 are in RAM; page 2 is swapped to disk; page 3 is not loaded yet")

## Real-World Example

A laptop with 8 GB RAM, 40 Chrome tabs and a 3 GB pandas DataFrame: Task Manager shows memory at 95% and the disk at 100%. Windows is paging to the page file. Closing tabs or processing the data in chunks immediately brings speed back.

On Linux, `free -h` shows swap use and `vmstat 1` shows pages swapped in/out per second (`si`/`so` columns).

## Comparisons

| Physical memory (RAM) | Virtual memory |
|---|---|
| Real hardware chips | An abstraction managed by the OS |
| Limited to installed size | Each process gets its own large address space |
| Shared by all processes | Private per process |

| Paging | Swapping (classic meaning) |
|---|---|
| Moves individual pages | Moves a whole process out of RAM |
| Used by modern OSs | Term now often used loosely for paging |

## Common Mistakes

- **Thinking virtual memory = extra RAM.** Disk is thousands of times slower than RAM.
- **Disabling the page file** to “save space”, which can cause crashes under memory pressure.
- **Ignoring high swap use on servers**, which often explains sudden slowness.

## Interview Questions

### Q: What is virtual memory?
> level: Basic | type: Definition | exp: Fresher

Virtual memory gives each process its own address space. The OS maps virtual pages to physical RAM frames or to disk using page tables, so processes are isolated and can use more address space than physical RAM.

### Q: What is a page fault, and is it always bad?
> level: Intermediate | type: Internal working | exp: 1–2 years

A page fault happens when a process accesses a page not currently mapped in RAM. The OS then loads it. Minor faults (page already in memory elsewhere, or first use of new memory) are normal and cheap. Major faults that read from disk are slow; many of them indicate memory pressure.

### Q: What is thrashing and how would you resolve it on a database server?
> level: Advanced | type: Troubleshooting | exp: 3–4 years

Thrashing is when the system spends most of its time moving pages between RAM and disk because active memory does not fit in RAM, so useful work almost stops. Resolve it by reducing memory demand (lower database buffer/cache settings to fit RAM, fewer concurrent queries, stop unnecessary services) or adding RAM, and monitor swap-in/swap-out rates to confirm.

## Practice

Open Task Manager → Performance → Memory. Note “In use” and “Committed”. Why can Committed be larger than installed RAM?

## Summary

- Virtual memory gives each process a **private address space** in **pages**.
- **Page tables + MMU** map pages to RAM or disk.
- Too much paging = **thrashing**: add RAM or reduce memory use.
