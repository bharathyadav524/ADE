---
id: c01-t056
title: "What is a Bit?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data, binary, bit]
objectives:
  - "Define a bit."
  - "Count values with n bits."
  - "Use bits as flags."
prerequisites: [c01-t055]
related: [c01-t057]
glossary:
  - term: "Bit"
    definition: "A binary digit, the smallest unit of data, with a value of 0 or 1."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Bit?**

## Technical Definition

A **bit** (binary digit) is the **smallest unit of data** in computing, holding one of two values: **0 or 1**. Physically it is represented by states such as low/high voltage, magnetized/not magnetized, or charged/not charged. With **n bits** you can represent **2ⁿ** different values.

## Simple Explanation

A bit is a light switch: off (0) or on (1). Eight switches together can show 256 different patterns.

## Why It Matters

Bits explain data sizes and network speeds (Mbps = mega**bits** per second, while file sizes are usually in bytes), integer limits (a 32-bit int), IPv4 addresses (32 bits) and subnet masks, and bit flags used for permissions and compact storage.

## How It Works Internally

1. Hardware stores each bit as a physical state.
2. Bits are grouped: 8 bits = 1 byte; 32/64 bits = a CPU word.
3. Each position has a power-of-two weight: 1, 2, 4, 8, …
4. Bitwise operations (`&`, `|`, `<<`) manipulate individual bits.

## Visual Explanation

![Bits combine into bytes](images/courses/c01/binary-byte.svg "Bits combine into bytes")

## Practical Implementation

Try it yourself:

```python
for n in [1, 2, 8, 16, 32]:
    print(f"{n:>2} bits -> {2**n:,} values")

print("13 in binary:", bin(13), "->", format(13, "08b"))

READ, WRITE, EXECUTE = 4, 2, 1
perm = READ | WRITE
print("Can write:", bool(perm & WRITE), "| Can execute:", bool(perm & EXECUTE))
print("100 Mbps is about", 100 / 8, "MB per second")
```

## Expected Output

```output
 1 bits -> 2 values
 2 bits -> 4 values
 8 bits -> 256 values
16 bits -> 65,536 values
32 bits -> 4,294,967,296 values
13 in binary: 0b1101 -> 00001101
Can write: True | Can execute: False
100 Mbps is about 12.5 MB per second
```

## Comparisons

| Bit (b) | Byte (B) |
|---|---|
| One binary digit | 8 bits |
| Network speed: Mbps | Storage/file size: MB |
| 0 or 1 | 256 values (0–255) |

## Common Mistakes

- Confusing Mb (megabits) with MB (megabytes) — an 8× difference.
- Forgetting that n bits give 2ⁿ values but the maximum is 2ⁿ − 1.

## Interview Questions

### Q: What is a bit?
> level: Basic | type: Definition | exp: Fresher

The smallest unit of data, a binary digit with value 0 or 1, physically stored as one of two states.

### Q: How many values can 8 bits represent?
> level: Basic | type: Conceptual | exp: Fresher

2⁸ = 256 values, from 0 to 255 if unsigned.

### Q: A 200 Mbps link: how long to copy a 1 GB file, ignoring overhead?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

1 GB ≈ 8,000 megabits (decimal). 8,000 / 200 = 40 seconds. In practice longer due to protocol overhead and disk/network limits.

## Practice

1. Write 200 in 8-bit binary.
2. Use bit flags to represent read/write for three users.

## Summary

- Bit = **0 or 1**, smallest unit.
- n bits → **2ⁿ values**.
- b (bits) for speed, B (bytes) for size.
