---
id: c01-t014
title: "What is Binary?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, what-is-binary]
objectives:
  - "Explain why computers use binary."
  - "Convert between decimal and binary."
  - "Use Python to check binary values."
prerequisites: [c01-t013]
related: [c01-t015]
glossary:
  - term: "Binary"
    definition: "The base-2 number system that uses only 0 and 1; computers use it because electronic circuits have two clear states."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-09
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is binary?**

## Technical Definition

**Binary** is the **base-2 number system**, using only the digits **0 and 1**. Each digit is a **bit**. Computers use binary because their electronic circuits (transistors) reliably represent two states, such as low/high voltage or off/on. Eight bits make one **byte**.

## Simple Explanation

In decimal (base 10), each position is worth 10 times more: 1, 10, 100. In binary, each position is worth **2 times more**: 1, 2, 4, 8, 16, 32, 64, 128.

To write **77** in binary, pick the place values that add up to 77:

**64 + 8 + 4 + 1 = 77** → put 1 in those places and 0 elsewhere → **01001101**.

## Why It Matters

Everything a computer stores — numbers, text, images, ML model weights — is binary underneath. Understanding bits and bytes explains file sizes, data types (`int32` vs `int64`), encodings (UTF-8) and why `0.1 + 0.2` is not exactly `0.3` in most languages.

## How It Works Internally

**Decimal → binary (divide by 2, keep remainders):**

| Step | 77 ÷ 2 | Remainder |
|---|---|---|
| 1 | 38 | 1 |
| 2 | 19 | 0 |
| 3 | 9 | 1 |
| 4 | 4 | 1 |
| 5 | 2 | 0 |
| 6 | 1 | 0 |
| 7 | 0 | 1 |

Read the remainders **bottom to top**: `1001101` → with 8 bits: `01001101`.

**Binary → decimal:** add the place values of the 1s: `1001101` = 64 + 8 + 4 + 1 = **77**.

## Visual Explanation

![Binary place values for 77 and the letter A](images/courses/c01/binary-byte.svg "Each bit has a place value; the 1s add up to the number")

## Practical Implementation

```python
n = 77
print(bin(n))                 # binary with 0b prefix
print(format(n, "08b"))       # 8-bit binary
print(int("1001101", 2))      # binary back to decimal
print(0.1 + 0.2)              # binary floating point is not exact
```

## Expected Output

```output
0b1001101
01001101
77
0.30000000000000004
```

`0.1` cannot be represented exactly in binary, just as 1/3 cannot be written exactly in decimal. For money, use `decimal.Decimal` or store amounts as whole paise/cents.

## Comparisons

| Decimal (base 10) | Binary (base 2) | Hexadecimal (base 16) |
|---|---|---|
| digits 0–9 | digits 0–1 | digits 0–9, A–F |
| 77 | 1001101 | 4D |
| used by people | used by hardware | short form of binary used by programmers |

## Common Mistakes

- **Reading remainders top to bottom** when converting — read bottom to top.
- **Using floats for money** and being surprised by rounding.
- **Mixing bits and bytes.** 100 Mbps (megabits) internet ≈ 12.5 MB/s (megabytes).

## Interview Questions

### Q: What is binary and why do computers use it?
> level: Basic | type: Definition | exp: Fresher

Binary is the base-2 number system using only 0 and 1. Computers use it because transistors can reliably hold two states (off/on, low/high voltage). Two states are easy to build, fast to switch and resistant to electrical noise.

### Q: Convert 77 to binary and explain.
> level: Intermediate | type: Coding | exp: Fresher

77 = 64 + 8 + 4 + 1, so the bits for 64, 8, 4 and 1 are 1 and the rest are 0: `1001101`, or `01001101` as an 8-bit byte. In Python, `format(77, "08b")` gives `01001101`.

### Q: Why does `0.1 + 0.2 == 0.3` return False in Python, and how do you handle it in data pipelines?
> level: Advanced | type: Troubleshooting | exp: 1–2 years

Floats use binary (IEEE 754), and 0.1 and 0.2 have no exact binary representation, so the sum is `0.30000000000000004`. Compare floats with a tolerance (`math.isclose`), and for financial data use fixed-point types: `Decimal` in Python, `DECIMAL(p, s)` in SQL and `DecimalType` in Spark.

## Practice

1. Convert 13 and 200 to 8-bit binary by hand, then check with `format(n, "08b")`.
2. What decimal number is `11111111`?

## Summary

- Binary = base 2, digits **0 and 1**; 1 digit = 1 **bit**, 8 bits = 1 **byte**.
- Place values: **128, 64, 32, 16, 8, 4, 2, 1**.
- Floats are binary approximations — use **Decimal** for money.
