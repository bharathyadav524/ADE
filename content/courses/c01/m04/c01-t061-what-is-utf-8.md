---
id: c01-t061
title: "What is UTF-8?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data, encoding, utf-8]
objectives:
  - "Explain how UTF-8 encodes 1–4 bytes."
  - "Know why UTF-8 is the default."
  - "Handle the UTF-8 BOM."
prerequisites: [c01-t060]
related: [c01-t062]
glossary:
  - term: "UTF-8"
    definition: "A variable-length Unicode encoding that stores each code point in 1 to 4 bytes and is backward compatible with ASCII."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is UTF-8?**

## Technical Definition

**UTF-8** is a **variable-length encoding** of Unicode that stores each code point in **1 to 4 bytes**: ASCII characters use 1 byte, most European letters 2, most Indian and Asian scripts 3, and emoji 4. It is backward compatible with ASCII and is the dominant encoding on the web, Linux, JSON, and most modern data formats.

## Simple Explanation

UTF-8 is a smart packing method: small common characters get a small box (1 byte); rare or complex ones get bigger boxes (up to 4 bytes).

## Why It Matters

Standardizing on UTF-8 across files, APIs and databases prevents most encoding bugs. JSON must be UTF-8 (RFC 8259). Excel sometimes needs a **BOM** (`utf-8-sig`) to open UTF-8 CSVs correctly — a frequent business-user complaint.

## How It Works Internally

1. Code points 0–127 → 1 byte `0xxxxxxx` (same as ASCII).
2. Up to U+07FF → 2 bytes `110xxxxx 10xxxxxx`.
3. Up to U+FFFF → 3 bytes (e.g., Telugu, Hindi).
4. Up to U+10FFFF → 4 bytes (emoji).
5. Continuation bytes always start with `10`, so a reader can resynchronize.

## Visual Explanation

![UTF-8 uses 1 to 4 bytes per character](images/courses/c01/utf8-encoding.svg "UTF-8 uses 1 to 4 bytes per character")

## Practical Implementation

Try it yourself:

```python
for ch in ["A", "é", "₹", "అ", "😀"]:
    b = ch.encode("utf-8")
    print(ch, len(b), "byte(s):", " ".join(f"{x:08b}" for x in b))

csv_text = "name,city\nRavi,Hyderabad\n"
print("utf-8    starts:", csv_text.encode("utf-8")[:3])
print("utf-8-sig starts:", csv_text.encode("utf-8-sig")[:3], "(BOM for Excel)")
```

## Expected Output

```output
A 1 byte(s): 01000001
é 2 byte(s): 11000011 10101001
₹ 3 byte(s): 11100010 10000010 10111001
అ 3 byte(s): 11100000 10110000 10000101
😀 4 byte(s): 11110000 10011111 10011000 10000000
utf-8    starts: b'nam'
utf-8-sig starts: b'\xef\xbb\xbf' (BOM for Excel)
```

## Comparisons

| UTF-8 | UTF-16 |
|---|---|
| 1–4 bytes | 2 or 4 bytes |
| ASCII compatible | Not ASCII compatible |
| Web, Linux, JSON, Parquet strings | Windows internals, Java/.NET strings |
| Smaller for English text | Can be smaller for some Asian text |

## Common Mistakes

- Counting string length as bytes (`len("అ")` is 1, but 3 bytes).
- Cutting a UTF-8 byte string in the middle of a character.
- Writing CSVs for Excel without BOM, then users see garbled text.

## Interview Questions

### Q: What is UTF-8?
> level: Basic | type: Definition | exp: Fresher

A variable-length Unicode encoding using 1–4 bytes per character, backward compatible with ASCII, and the standard encoding for the web and most data formats.

### Q: How many bytes does UTF-8 use for Telugu letters and for emoji?
> level: Intermediate | type: Internal working | exp: 1–2 years

Telugu letters (U+0C00–U+0C7F) use 3 bytes; emoji above U+FFFF use 4 bytes.

### Q: What is a BOM and when would you use utf-8-sig?
> level: Intermediate | type: Production engineering | exp: 1–2 years

A Byte Order Mark (EF BB BF for UTF-8) at the start of a file signals the encoding. Excel on Windows needs it to open UTF-8 CSVs correctly, so use `utf-8-sig` for files meant for Excel; most other tools prefer no BOM.

## Practice

1. Print byte lengths of "Bharath" and "భరత్".
2. Write a CSV with `utf-8-sig` and open it in Excel.

## Summary

- UTF-8 = **1–4 bytes**, ASCII-compatible.
- The default for web, JSON, Linux and data formats.
- Use `utf-8-sig` only for Excel-bound CSVs.
