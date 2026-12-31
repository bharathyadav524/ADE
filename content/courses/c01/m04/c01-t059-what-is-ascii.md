---
id: c01-t059
title: "What is ASCII?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data, encoding, ascii]
objectives:
  - "Define ASCII and its range."
  - "Use ord/chr."
  - "Know ASCII limitations."
prerequisites: [c01-t058]
related: [c01-t060]
glossary:
  - term: "ASCII"
    definition: "American Standard Code for Information Interchange: a 7-bit encoding of 128 characters (0–127)."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is ASCII?**

## Technical Definition

**ASCII** (American Standard Code for Information Interchange) is a **7-bit** character encoding that defines **128 characters** (codes 0–127): English letters, digits 0–9, punctuation and 33 control characters such as newline (10) and tab (9). It is the first 128 characters of Unicode and is byte-for-byte compatible with UTF-8.

## Simple Explanation

ASCII is a small dictionary from the 1960s: A = 65, a = 97, 0 = 48. It covers English but not ₹, é or Telugu letters.

## Why It Matters

Control characters (`\r\n`, tab, NUL) from ASCII still cause pipeline bugs: Windows line endings, tab-delimited files, hidden characters breaking joins. Many legacy systems and protocols (HTTP headers, SMTP) are ASCII-based.

## How It Works Internally

1. Each character gets a number 0–127 that fits in 7 bits.
2. Stored in one byte, the top bit is 0.
3. Codes 0–31 and 127 are control characters (non-printing).
4. Upper and lower case differ by 32 (A=65, a=97).
5. Extended "ASCII" pages (128–255) are not standard ASCII; they vary by code page.

## Visual Explanation

![ASCII code ranges](images/courses/c01/ascii-ranges.svg "ASCII code ranges")

## Practical Implementation

Try it yourself:

```python
for ch in ["A", "a", "0", " ", "\n"]:
    print(repr(ch), "->", ord(ch))
print(chr(72) + chr(105))
print("Lower-case 'b' from 'B':", chr(ord("B") + 32))
print("'Rs. 500' is ASCII:", "Rs. 500".isascii(), "| '₹500' is ASCII:", "₹500".isascii())
print("Windows line ending bytes:", "\r\n".encode("ascii"))
```

## Expected Output

```output
'A' -> 65
'a' -> 97
'0' -> 48
' ' -> 32
'\n' -> 10
Hi
Lower-case 'b' from 'B': b
'Rs. 500' is ASCII: True | '₹500' is ASCII: False
Windows line ending bytes: b'\r\n'
```

## Comparisons

| ASCII | Unicode |
|---|---|
| 128 characters | 150,000+ characters |
| English only | All languages, symbols, emoji |
| 7 bits | Code points up to U+10FFFF |
| Subset of Unicode | Superset |

## Common Mistakes

- Calling Windows-1252 or Latin-1 "ASCII".
- Hidden control characters (`\r`, NUL) causing failed comparisons — strip/clean them.
- Assuming sorting by ASCII order is alphabetical ("Z" sorts before "a").

## Interview Questions

### Q: What is ASCII?
> level: Basic | type: Definition | exp: Fresher

A 7-bit encoding standard of 128 characters (0–127): English letters, digits, punctuation and control codes.

### Q: Why is UTF-8 backward compatible with ASCII?
> level: Intermediate | type: Internal working | exp: 1–2 years

UTF-8 encodes code points 0–127 as a single byte with the same value as ASCII. So any valid ASCII file is also a valid UTF-8 file.

### Q: A join on customer names fails even though names look identical. What could be wrong?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

Hidden characters: trailing spaces, `\r` from Windows line endings, non-breaking spaces, or different Unicode forms. Compare `repr()`/lengths and clean with trim and normalization before joining.

## Practice

1. Print the ASCII codes of your name.
2. Remove `\r` from all lines of a Windows text file.

## Summary

- ASCII = **128 characters, 7 bits**.
- English-only; control codes cause hidden bugs.
- First 128 Unicode/UTF-8 values = ASCII.
