---
id: c01-t057
title: "What is a Byte?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data, byte, storage]
objectives:
  - "Define a byte."
  - "Convert between KB/MB/GB and KiB/MiB/GiB."
  - "Measure data sizes in code."
prerequisites: [c01-t056]
related: [c01-t058]
glossary:
  - term: "Byte"
    definition: "A group of 8 bits, the basic addressable unit of memory and storage."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Byte?**

## Technical Definition

A **byte** is a group of **8 bits** and the basic **addressable unit** of computer memory and storage. One byte holds 256 values (0–255), enough for one ASCII character. Larger units use decimal prefixes (**KB = 1,000 B**, MB, GB, TB) or binary prefixes (**KiB = 1,024 B**, MiB, GiB, TiB).

## Simple Explanation

If a bit is one switch, a byte is a row of eight switches — enough to store one English letter.

## Why It Matters

Data engineers size everything in bytes: file sizes, Parquet file targets (~128 MB–1 GB), Spark partition sizes, storage costs per GB, memory limits of a cluster. The KB vs KiB difference explains why a "1 TB" disk shows about 931 GB in Windows.

## How It Works Internally

1. Memory addresses point to individual bytes.
2. Larger values use several bytes (a 64-bit integer = 8 bytes).
3. **Endianness** decides the byte order of multi-byte values (most CPUs: little-endian).
4. Files are sequences of bytes; the format decides what they mean.

## Visual Explanation

![8 bits make one byte](images/courses/c01/binary-byte.svg "8 bits make one byte")

## Practical Implementation

Try it yourself:

```python
text = "Hyderabad"
print("Characters:", len(text), "| Bytes (UTF-8):", len(text.encode("utf-8")))

n = 1_000
print("1000 as 4 bytes (little-endian):", n.to_bytes(4, "little").hex(" "))

disk = 1_000_000_000_000           # a "1 TB" disk in decimal bytes
print("1 TB =", round(disk / 1024**3, 1), "GiB (what Windows shows as GB)")
for unit, size in [("KB", 10**3), ("KiB", 2**10), ("MB", 10**6), ("MiB", 2**20)]:
    print(unit, "=", f"{size:,}", "bytes")
```

## Expected Output

```output
Characters: 9 | Bytes (UTF-8): 9
1000 as 4 bytes (little-endian): e8 03 00 00
1 TB = 931.3 GiB (what Windows shows as GB)
KB = 1,000 bytes
KiB = 1,024 bytes
MB = 1,000,000 bytes
MiB = 1,048,576 bytes
```

## Comparisons

| Decimal (SI) | Binary (IEC) |
|---|---|
| 1 KB = 1,000 B | 1 KiB = 1,024 B |
| 1 MB = 10⁶ B | 1 MiB = 1,048,576 B |
| 1 GB = 10⁹ B | 1 GiB = 1,073,741,824 B |
| Used by disk makers, networking | Used by OS memory, Windows sizes |

## Common Mistakes

- Assuming 1 character = 1 byte — UTF-8 uses up to 4 bytes.
- Mixing KB and KiB in capacity planning.
- Producing millions of tiny files (KBs) in a data lake — very slow to read.

## Interview Questions

### Q: What is a byte?
> level: Basic | type: Definition | exp: Fresher

A unit of 8 bits, the smallest addressable unit of memory, holding values 0–255.

### Q: Why does a 1 TB disk show about 931 GB?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Manufacturers use decimal units (10¹² bytes). Windows divides by 1024³ (binary GiB) but labels it GB, so 10¹² / 1,073,741,824 ≈ 931.

### Q: What is the small-file problem in data lakes?
> level: Advanced | type: Production engineering | exp: 3–4 years

Many tiny files (KBs) cause high metadata and open/list overhead, slow Spark jobs and poor compression. Fix by compacting files to around 128 MB–1 GB (e.g., Delta OPTIMIZE) and controlling partitions when writing.

## Practice

1. Find the UTF-8 byte length of your name in Telugu script.
2. Convert 5 GiB to bytes.

## Summary

- Byte = **8 bits**, smallest addressable unit.
- KB (1000) vs KiB (1024).
- Byte sizes drive storage, cost and performance decisions.
