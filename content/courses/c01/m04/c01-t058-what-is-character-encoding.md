---
id: c01-t058
title: "What is Character Encoding?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data, encoding, text]
objectives:
  - "Define character encoding."
  - "Explain encode/decode and mojibake."
  - "Read files with the right encoding."
prerequisites: [c01-t057]
related: [c01-t059]
glossary:
  - term: "Character encoding"
    definition: "A set of rules that maps characters to numbers and those numbers to bytes for storage or transmission."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Character Encoding?**

## Technical Definition

**Character encoding** is a system that maps **characters to numeric codes** and those codes to **bytes**, so text can be stored and transmitted. **Encoding** converts text → bytes; **decoding** converts bytes → text. Common encodings: ASCII, UTF-8, UTF-16, Windows-1252 (cp1252), ISO-8859-1 (Latin-1).

## Simple Explanation

Computers store only numbers. An encoding is the agreed dictionary: "A = 65". If the writer and reader use different dictionaries, the text turns into garbage like `Ã©` — called **mojibake**.

## Why It Matters

Encoding issues are a classic pipeline failure: a CSV exported from Excel in cp1252 read as UTF-8 crashes with `UnicodeDecodeError`, or names with accents/Indian scripts become garbled. Specifying the encoding explicitly in every read and write avoids this.

## How It Works Internally

1. A character set assigns each character a number (Unicode: é = U+00E9).
2. The encoding turns that number into bytes (UTF-8: C3 A9).
3. The bytes are written to a file or network.
4. The reader must decode using the **same** encoding.
5. Files do not reliably label their own encoding (except a BOM), so the producer and consumer must agree.

## Visual Explanation

![Encoding turns characters into bytes](images/courses/c01/utf8-encoding.svg "Encoding turns characters into bytes")

## Practical Implementation

Try it yourself:

```python
text = "café"
utf8 = text.encode("utf-8")
cp = text.encode("cp1252")
print("UTF-8 bytes :", utf8.hex(" "))
print("cp1252 bytes:", cp.hex(" "))

print("Wrong decode (mojibake):", utf8.decode("cp1252"))
try:
    cp.decode("utf-8")
except UnicodeDecodeError as e:
    print("Error:", e.reason)
print("Correct decode:", cp.decode("cp1252"))
```

## Expected Output

```output
UTF-8 bytes : 63 61 66 c3 a9
cp1252 bytes: 63 61 66 e9
Wrong decode (mojibake): cafÃ©
Error: unexpected end of data
Correct decode: café
```

## Comparisons

| Encode | Decode |
|---|---|
| Text → bytes | Bytes → text |
| `"é".encode("utf-8")` | `b"\xc3\xa9".decode("utf-8")` |
| When writing/sending | When reading/receiving |

## Common Mistakes

- Relying on the default encoding — it differs between Windows and Linux.
- Using `errors="ignore"` and silently losing characters.
- Double encoding (encoding already-encoded text) creating `Ã©`.

## Interview Questions

### Q: What is character encoding?
> level: Basic | type: Definition | exp: Fresher

Rules that map characters to numbers and then to bytes so text can be stored and transmitted; e.g., UTF-8 encodes "A" as one byte 0x41.

### Q: What is mojibake and why does it happen?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

Garbled text such as `cafÃ©`. It happens when bytes written in one encoding are decoded with another, e.g., UTF-8 bytes read as cp1252.

### Q: How do you fix a UnicodeDecodeError while reading a CSV?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

Find the real encoding (ask the producer, check for a BOM, try cp1252/utf-16), then read with it explicitly, e.g., `open(path, encoding="cp1252")` or `pd.read_csv(path, encoding="cp1252")`. Then standardize by writing UTF-8.

## Practice

1. Encode "నమస్తే" in UTF-8 and count the bytes.
2. Write a file in cp1252 and read it with the wrong and right encoding.

## Summary

- Encoding = **characters ↔ bytes** rules.
- Writer and reader must use the **same** encoding.
- Always specify encoding; standardize on UTF-8.
