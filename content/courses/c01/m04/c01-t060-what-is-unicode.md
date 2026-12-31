---
id: c01-t060
title: "What is Unicode?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data, encoding, unicode]
objectives:
  - "Define Unicode and code points."
  - "Distinguish Unicode from UTF-8."
  - "Normalize text for comparisons."
prerequisites: [c01-t059]
related: [c01-t061]
glossary:
  - term: "Unicode"
    definition: "A universal standard that assigns a unique code point to every character in every writing system."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Unicode?**

## Technical Definition

**Unicode** is a universal **character set** standard that assigns a unique number called a **code point** (written `U+0041`) to every character in nearly all writing systems, plus symbols and emoji — over 150,000 characters, with room up to U+10FFFF. Unicode itself is not a byte format; **encodings** such as UTF-8, UTF-16 and UTF-32 store code points as bytes.

## Simple Explanation

Unicode is one giant world dictionary: every letter in English, Telugu, Hindi, Chinese and every emoji gets its own number. UTF-8 is the way to write those numbers on disk.

## Why It Matters

Customer names, addresses and product data in India are multilingual. Pipelines must keep Unicode intact end to end (source → files → database `NVARCHAR` → reports). Unicode **normalization** matters when the same visible text can be built from different code points.

## How It Works Internally

1. Each character has one code point: `అ` = U+0C05.
2. Some visible characters can be composed differently (é as U+00E9, or e + U+0301).
3. **Normalization** (NFC, NFD) converts text to one consistent form for comparison.
4. An encoding (UTF-8) turns code points into bytes for storage.

## Visual Explanation

![Unicode code points and their UTF-8 bytes](images/courses/c01/utf8-encoding.svg "Unicode code points and their UTF-8 bytes")

## Practical Implementation

Try it yourself:

```python
import unicodedata

for ch in ["A", "₹", "అ", "😀"]:
    print(ch, f"U+{ord(ch):04X}", unicodedata.name(ch))

a = "caf\u00e9"        # é as one code point
b = "cafe\u0301"       # e + combining accent
print("Look same:", a, b, "| equal:", a == b)
print("After NFC:", unicodedata.normalize("NFC", a) == unicodedata.normalize("NFC", b))
```

## Expected Output

```output
A U+0041 LATIN CAPITAL LETTER A
₹ U+20B9 INDIAN RUPEE SIGN
అ U+0C05 TELUGU LETTER A
😀 U+1F600 GRINNING FACE
Look same: café café | equal: False
After NFC: True
```

## Comparisons

| Unicode | UTF-8 |
|---|---|
| Character set (numbers for characters) | Encoding (how numbers become bytes) |
| `€` = U+20AC | `€` = E2 82 AC |
| One standard | One of several encodings (UTF-8/16/32) |

## Common Mistakes

- Saying "Unicode file" when meaning a specific encoding (UTF-8 or UTF-16).
- Using `VARCHAR` with a non-Unicode collation for multilingual data in SQL Server — use `NVARCHAR` or a UTF-8 collation.
- Comparing text without normalization.

## Interview Questions

### Q: What is Unicode?
> level: Basic | type: Definition | exp: Fresher

A universal standard that gives every character in every writing system a unique code point, like U+0041 for "A".

### Q: What is the difference between Unicode and UTF-8?
> level: Intermediate | type: Comparison | exp: 1–2 years

Unicode is the character set — it defines code points. UTF-8 is an encoding — it defines how those code points are stored as 1 to 4 bytes.

### Q: What is Unicode normalization and when do you need it?
> level: Advanced | type: Conceptual | exp: 3–4 years

Converting equivalent character sequences to one standard form (NFC or NFD). Needed before comparing, de-duplicating or joining text, since "é" can be one code point or "e" plus a combining accent.

## Practice

1. Print the code points of "నమస్తే".
2. Normalize a list of names and remove duplicates.

## Summary

- Unicode = **one code point per character**, all languages.
- Encodings (UTF-8) store code points as bytes.
- Normalize before comparing text.
