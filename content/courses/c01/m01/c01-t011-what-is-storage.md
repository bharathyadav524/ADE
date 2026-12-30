---
id: c01-t011
title: "What is Storage?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, what-is-storage]
objectives:
  - "Explain what storage is and how it differs from memory."
  - "Name storage types: HDD, SSD, USB, cloud."
  - "Understand storage units and capacity."
prerequisites: [c01-t010]
related: [c01-t012]
glossary:
  - term: "Storage"
    definition: "Non-volatile hardware or service that keeps data and programs permanently, even when power is off."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-09
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is storage?**

## Technical Definition

**Storage** (secondary storage) is **non-volatile** hardware or service that keeps data, programs and the operating system **permanently**, even without power. Examples: **HDD, SSD, USB flash drives, memory cards** and **cloud storage** such as Azure Blob Storage and ADLS Gen2.

## Simple Explanation

RAM is your desk; storage is your cupboard. The cupboard is bigger and keeps things safely overnight, but taking things out takes longer. When you **save** a file, it moves from RAM into storage.

## Why It Matters

Data engineering is largely about moving data **between storages**: from a database or files into a **data lake** (ADLS), then into **Delta tables** and warehouses. Storage type, file format and location affect speed and cost.

## How It Works Internally

1. The OS organises storage with a **file system** (NTFS on Windows, ext4 on Linux) into files and folders.
2. When you open a file, the OS reads its **blocks** from the drive into **RAM**.
3. When you save, the OS writes the changed blocks back to the drive.
4. In the cloud, storage is accessed over the **network** using APIs; services keep several copies of the data for durability.

**Units:** 1 KB = 1,000 bytes, 1 MB = 1,000 KB, 1 GB = 1,000 MB, 1 TB = 1,000 GB (drive makers use powers of 1,000; Windows shows sizes using 1,024 — that is why a “1 TB” disk shows about 931 GB).

## Visual Explanation

![Memory hierarchy from registers to HDD](images/courses/c01/memory-hierarchy.svg "Storage is at the bottom: large, cheap per GB, non-volatile and slower than RAM")

## Practical Implementation

Check your disk space with Python:

```python
import shutil

total, used, free = shutil.disk_usage("/")
gb = 1024 ** 3
print(f"Total: {total / gb:.0f} GB")
print(f"Used:  {used / gb:.0f} GB")
print(f"Free:  {free / gb:.0f} GB")
```

## Expected Output

```output
Total: 476 GB
Used:  312 GB
Free:  164 GB
```

Your numbers will be different. On Windows, `"/"` means the root of the current drive; you can also pass `"C:\\"`.

## Comparisons

| Storage | RAM |
|---|---|
| Non-volatile | Volatile |
| Large and cheap per GB | Smaller and more expensive per GB |
| Slower | Much faster |
| Keeps files, apps, OS | Keeps running programs |

| Local storage (SSD) | Cloud storage (Azure Blob/ADLS) |
|---|---|
| Inside one machine | Accessed over the network from anywhere |
| Fixed capacity | Practically unlimited, pay per GB |
| You handle backups | Built-in redundancy options |

## Common Mistakes

- **Calling storage “memory”.** In interviews, keep the terms separate.
- **Expecting a “1 TB” drive to show exactly 1,000 GB in Windows.**
- **Treating cloud storage like a local disk** — every read goes over the network, so file sizes and formats matter.

## Interview Questions

### Q: What is storage, and how is it different from memory?
> level: Basic | type: Comparison | exp: Fresher

Storage keeps data permanently without power (HDD, SSD, cloud). Memory (RAM) is temporary working space for running programs and is much faster but volatile. Programs and data are loaded from storage into memory to be used.

### Q: Why does a 1 TB drive show around 931 GB in Windows?
> level: Intermediate | type: Conceptual | exp: Fresher

Drive makers count 1 TB as 10¹² bytes. Windows divides by 1,024³ to show GB (technically GiB), so 10¹² ÷ 1,073,741,824 ≈ 931. No space is missing.

### Q: Why do data lakes prefer a few large Parquet files over many tiny CSV files?
> level: Advanced | type: Production engineering | exp: 3–4 years

Each file read over cloud storage has overhead (listing, opening, network round trips). Thousands of tiny files spend more time on overhead than reading data — the *small files problem*. Parquet is columnar and compressed, so engines read only the needed columns and less data. Files of roughly hundreds of MB to about 1 GB are a common target.

## Practice

1. Run the disk-usage example. How much free space do you have?
2. Convert 2.5 GB to MB using decimal units.

## Summary

- Storage is **non-volatile** and keeps data permanently.
- Data moves **storage → RAM → CPU** to be used.
- Cloud storage (Blob, ADLS) is the foundation of data lakes.
