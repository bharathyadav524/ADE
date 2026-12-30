---
id: c01-t012
title: "What is the Difference Between HDD and SSD?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, what-is-the-difference-between-hdd-and-ssd]
objectives:
  - "Explain how an HDD and an SSD store data."
  - "Compare speed, durability, cost and use cases."
  - "Choose the right storage for a workload."
prerequisites: [c01-t011]
related: [c01-t013]
glossary:
  - term: "SSD"
    definition: "Solid State Drive: storage that keeps data in NAND flash memory chips with no moving parts."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-09
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is the difference between an HDD and an SSD?**

## Technical Definition

An **HDD (Hard Disk Drive)** stores data magnetically on **spinning platters**, read and written by a **moving head**. An **SSD (Solid State Drive)** stores data in **NAND flash memory chips** managed by a **controller**, with **no moving parts**. SSDs are much faster, especially for random access; HDDs are cheaper per terabyte.

## Simple Explanation

An HDD is like a **record player**: the disk spins and an arm moves to the right place before it can read. An SSD is like a **USB pen drive**: it reaches any data electronically, almost instantly.

## Why It Matters

Booting, opening apps and reading many small files are much faster on SSDs. Databases and data processing benefit greatly. HDDs are still used for large, cheap archive storage. In Azure, managed disks come in HDD and SSD tiers with different performance and price.

## How It Works Internally

**HDD:**

1. Platters spin at a fixed speed, for example 7,200 RPM.
2. The actuator arm moves the head to the right track (**seek time**).
3. It waits for the sector to rotate under the head (**rotational latency**).
4. Then it reads or writes magnetically. Seek + rotation take milliseconds.

**SSD:**

1. The controller maps the logical address to a location in NAND chips.
2. It reads the cells electronically — no seek, no rotation.
3. Writes go to free pages; old pages are erased in blocks later (**garbage collection**), and writes are spread out (**wear levelling**).
4. **NVMe** SSDs connect over PCIe and are much faster than older **SATA** SSDs.

## Visual Explanation

![How an HDD and an SSD store data](images/courses/c01/hdd-vs-ssd.svg "HDD: spinning platter and moving head. SSD: controller and NAND flash chips")

## Real-World Example

Replacing an old laptop HDD with an SSD often makes Windows start several times faster, even with the same CPU and RAM, because boot reads thousands of small files — the HDD’s weakest point.

## Comparisons

| Feature | HDD | SSD |
|---|---|---|
| How data is stored | Magnetic, spinning platters | NAND flash chips |
| Moving parts | Yes | No |
| Random access | Slow (milliseconds) | Very fast (microseconds) |
| Cost per TB | Lower | Higher |
| Shock resistance | Weaker | Stronger |
| Noise | Audible | Silent |
| Best for | Archives, backups, bulk storage | OS, apps, databases, active data |

## Common Mistakes

- **Comparing only sequential speed.** The biggest difference is in **random** reads of small files.
- **Thinking all SSDs are equal.** NVMe SSDs are much faster than SATA SSDs.
- **Defragmenting SSDs.** It does not help and adds wear; Windows runs TRIM instead.

## Interview Questions

### Q: What is the difference between an HDD and an SSD?
> level: Basic | type: Comparison | exp: Fresher

An HDD stores data on spinning magnetic platters read by a moving head, so it is slower and has moving parts. An SSD stores data in flash chips with no moving parts, so it is much faster, silent and more shock-resistant, but usually more expensive per TB.

### Q: Why is an HDD so slow for random reads?
> level: Intermediate | type: Internal working | exp: Fresher

Each random read needs a **seek** (move the head) and **rotational latency** (wait for the sector to come round), together several milliseconds. An SSD has no mechanical movement, so a random read takes microseconds.

### Q: How would you choose storage tiers for a data platform?
> level: Advanced | type: Architecture | exp: 3–4 years

Match storage to access pattern and cost: **SSD/premium** storage for databases, hot data and low-latency workloads; **standard/HDD-backed** or cool/archive tiers for backups and rarely read history. In data lakes, use lifecycle policies to move old data to cheaper tiers automatically, and keep frequently queried tables on faster storage or caches.

## Practice

Your company stores 50 TB of 7-year-old logs that are read once a year, and a 200 GB database used all day. Which storage would you pick for each, and why?

## Summary

- HDD: **spinning platters + moving head** → cheap, large, slow random access.
- SSD: **flash + controller** → fast, silent, durable, costlier per TB.
- Use SSD for active data; HDD/archive tiers for bulk and backups.
