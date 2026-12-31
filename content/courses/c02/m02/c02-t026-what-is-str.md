---
id: c02-t026
title: "What is str?"
status: published
sample: false
difficulty: Beginner
version: 1.0.0
updated: 2026-12-09
tags: [python, variables-data-types, what-is-str]
objectives:
  - Give a short, accurate interview definition.
  - Explain how it works internally, with a diagram.
  - Apply it correctly in code and avoid common mistakes.
prerequisites: [c02-t025]
related: [c02-t027]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Rewritten with a textbook definition, topic-specific visual, verified code output and interview Q&A.
---

## Interview Question

**What is str?**

## Technical Definition

`str` is Python's built-in **text type**: an **immutable sequence of Unicode code points**. Strings support indexing, slicing, iteration and many methods, and every method that appears to change a string actually returns a **new** string.

## Detailed Explanation

- **Literals:** `'single'`, `"double"`, `'''triple'''` for multi-line text, raw strings `r"C:\path"`, and f-strings `f"{name}"`.
- **Unicode:** a `str` holds characters (code points), not bytes. `len()` counts code points. Converting to bytes requires an encoding: `text.encode("utf-8")`.
- **Sequence behaviour:** `s[0]` first character, `s[-1]` last, `s[1:4]` slice (start included, end excluded), `for ch in s`.
- **Immutability:** `s[0] = "H"` raises `TypeError`. Methods like `.upper()`, `.strip()`, `.replace()` return new strings.
- **Internal storage (CPython):** PEP 393 stores each string with 1, 2 or 4 bytes per character, depending on the widest character it contains, to save memory.

## Simple Explanation

A string is text: a name, a sentence, a line from a file. Each character has a position number starting at 0. You cannot change a character inside a string; you create a new string with the change instead.

## Why It Matters

Almost every program handles text: file paths, CSV values, JSON, log messages, user input and API data. Understanding Unicode and immutability prevents encoding errors and slow string-building code.

## How It Works Internally

1. `"Hyderabad"` creates a `str` object holding 9 code points.
2. `name[0]` returns a new one-character string `"H"`.
3. `name[0:5]` copies positions 0–4 into a new string `"Hyder"`.
4. `"తెలుగు"` is 6 code points, but its UTF-8 encoding is 18 bytes (3 bytes per Telugu code point).

## Visual Explanation

```mermaid
flowchart LR
  subgraph S["str 'DATA'"]
    C0["index 0<br/>D"] --- C1["index 1<br/>A"] --- C2["index 2<br/>T"] --- C3["index 3<br/>A"]
  end
  S --> SL["slice [1:3] → 'AT'"]
  S --> NG["negative index [-1] → 'A'"]
```

Indexes start at 0. A slice `[1:3]` includes position 1 and stops **before** position 3.

## Real-World Example

When reading a CSV exported from Excel, a field may contain `"  Hyderabad "`. `city.strip().title()` returns a cleaned **new** string; the original remains unchanged unless you rebind the name: `city = city.strip().title()`.

## Comparisons

| | `str` | `bytes` | `list` of characters |
|---|---|---|---|
| Holds | Unicode code points | Raw bytes 0–255 | References to 1-char strings |
| Mutable | No | No | Yes |
| `len()` counts | Characters | Bytes | Items |

## Practical Implementation

```python
name = "Hyderabad"
print(name[0], name[-1], name[0:5])
print(len("తెలుగు"), len("తెలుగు".encode("utf-8")))
s = "data"
t = s.upper()
print(s, t)
print(", ".join(["SQL", "Python", "Spark"]))
```

## Expected Output

```text
H d Hyder
6 18
data DATA
SQL, Python, Spark
```

This output was produced by running the code above with Python 3.

## Common Mistakes

- Trying to change a character with `s[0] = "x"`.
- Calling `s.upper()` without assigning the result.
- Building long strings with `+=` inside a loop; use `"".join(parts)`.

## Troubleshooting

`UnicodeDecodeError` when reading a file means the bytes are not valid in the assumed encoding. Open the file with the correct encoding, for example `open(path, encoding="utf-8")`, or `"utf-8-sig"` for CSV files saved by Excel with a BOM.

## Interview Questions

### Q: What is str in Python?
> level: Basic | type: Definition | exp: Fresher

The built-in immutable sequence of Unicode code points used to represent text.

### Q: Why are Python strings immutable?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Immutability makes strings hashable (usable as dict keys), safe to share between references, and allows interning and caching.

### Q: Why can `len(text)` differ from the file size?
> level: Advanced | type: Internal working | exp: 3–4 years

`len()` counts code points, while file size counts encoded bytes. In UTF-8 a code point uses 1–4 bytes, so non-ASCII text such as Telugu needs more bytes than characters.

## Practice

1. Reverse a string with slicing `s[::-1]`.
2. Count characters and UTF-8 bytes of your name in your mother tongue.
3. Join a list of words with `" | "`.

## Guided Textbook Review

**Definition to remember:** `str` is Python's built-in **text type**: an **immutable sequence of Unicode code points**. Strings support indexing, slicing, iteration and many methods, and every method that appears to change a string actually returns a **new** string.

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is str? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Variables & Data Types. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Variables & Data Types](/images/courses/c02/concept-02.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- `str` is an immutable sequence of Unicode code points.
- Indexing starts at 0; slices exclude the end index.
- Methods return new strings; encode to bytes explicitly.
