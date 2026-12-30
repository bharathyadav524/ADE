---
id: c01-t015
title: "How Does a Computer Store Data?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, how-does-a-computer-store-data]
objectives:
  - "Explain how numbers, text, images and files are stored as bits."
  - "Understand character encoding with UTF-8."
  - "Calculate simple storage sizes."
prerequisites: [c01-t014]
related: [c01-t001]
glossary:
  - term: "Encoding"
    definition: "A rule that maps information such as characters or colours to numbers, which are then stored as bits."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-09
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**How does a computer store data?**

## Technical Definition

A computer stores all data as **bits (0s and 1s)** grouped into **bytes**. Different kinds of data use agreed **encodings**: integers in binary, decimals as floating point, text as character codes (**UTF-8**), images as pixel colour values, and sound as samples. These bytes are kept temporarily in **RAM** and permanently in **storage** as files, organised by the file system.

## Simple Explanation

The computer only understands numbers. So we turn everything into numbers first:

| Data | Turned into numbers by… | Example |
|---|---|---|
| Whole number | binary | 77 → `01001101` |
| Text | character codes (UTF-8) | `A` → 65 → `01000001` |
| Image | red, green, blue value per pixel (0–255) | orange pixel → (255, 165, 0) |
| Sound | thousands of loudness samples per second | music at 44,100 samples/second |
| True/False | one bit | True → 1 |

## Why It Matters

Encoding problems are common in data work: a CSV saved in one encoding and read in another shows broken characters such as `Ã©` instead of `é`. Knowing how data becomes bytes also explains file sizes and why formats like Parquet compress data so well.

## How It Works Internally

1. A program holds values in **RAM** as bytes according to their type (for example a 64-bit integer uses 8 bytes).
2. Text is **encoded**: UTF-8 uses **1 byte for English letters** (ASCII) and **2–4 bytes** for other characters such as `é` or `₹`.
3. When saved, bytes are written to a **file** on storage. The **file format** (CSV, JSON, PNG, Parquet) defines how bytes are arranged.
4. The **file system** records where the file’s blocks are on the disk, its name, size and permissions.
5. To read, the program loads bytes and **decodes** them with the same rules.

## Visual Explanation

![How the character A becomes the byte 01000001](images/courses/c01/binary-byte.svg "Character → number → bits")

## Practical Implementation

```python
text = "A"
print(ord(text))                      # character -> number
print(format(ord(text), "08b"))       # number -> bits
print("é".encode("utf-8"), len("é".encode("utf-8")))
print("₹".encode("utf-8"), len("₹".encode("utf-8")))
```

## Expected Output

```output
65
01000001
b'\xc3\xa9' 2
b'\xe2\x82\xb9' 3
```

`A` needs 1 byte, `é` needs 2 bytes and the rupee sign `₹` needs 3 bytes in UTF-8.

**Size example:** a 1920 × 1080 photo has 2,073,600 pixels × 3 bytes (R, G, B) = about **6.2 MB** uncompressed. JPEG compression makes the file much smaller.

## Comparisons

| ASCII | UTF-8 |
|---|---|
| 128 characters (English letters, digits, symbols) | All Unicode characters (Telugu, Hindi, emoji, ₹) |
| 1 byte per character | 1–4 bytes per character |
| Old standard | The standard for the web and modern data |

## Common Mistakes

- **Reading a file with the wrong encoding**, producing broken characters. Always state `encoding="utf-8"`.
- **Assuming 1 character = 1 byte.** True only for ASCII.
- **Thinking a file extension changes the data.** Renaming `.txt` to `.zip` does not change the bytes inside.

## Interview Questions

### Q: How does a computer store text?
> level: Basic | type: Internal working | exp: Fresher

Each character is mapped to a number (code point) by Unicode, and that number is stored as bytes using an encoding such as UTF-8. For example, `A` is 65, stored as one byte `01000001`. Non-English characters use 2–4 bytes in UTF-8.

### Q: What is the difference between ASCII and UTF-8?
> level: Intermediate | type: Comparison | exp: Fresher

ASCII defines 128 characters, each stored in 1 byte. UTF-8 can encode every Unicode character using 1–4 bytes, and it is backward compatible with ASCII: English text is identical in both. UTF-8 is the standard for web pages, JSON and most data files.

### Q: A CSV from a vendor shows `Ã©` instead of `é` after loading. What happened and how do you fix it?
> level: Advanced | type: Troubleshooting | exp: 1–2 years

The file was written in UTF-8 (`é` = bytes `C3 A9`) but read as Windows-1252/Latin-1, which shows those two bytes as `Ã©`. Read it with the correct encoding (`encoding="utf-8"` in pandas or `.option("encoding", "UTF-8")` in Spark), agree on UTF-8 with the vendor, and add a data quality check for unexpected characters.

## Practice

1. Find the number for `a` (lowercase) with `ord("a")`. Is it the same as `A`?
2. How many bytes does the string `"Hi₹"` use in UTF-8? Check with `len("Hi₹".encode("utf-8"))`.

## Summary

- Everything is stored as **bits and bytes**.
- **Encodings** turn text, images and sound into numbers.
- Use **UTF-8** for text, and always read files with the encoding they were written in.
