---
id: c01-t061
title: What is UTF-8?
status: review
sample: false
difficulty: Beginner
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- data-representation
- what-is-utf-8
objectives:
- Define what is utf-8 in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t060
related:
- c01-t062
glossary:
- term: What is UTF-8
  definition: UTF-8 is a variable-length Unicode encoding using one to four bytes per code point.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is UTF-8?**

## Technical Definition

UTF-8 is a variable-length Unicode encoding using one to four bytes per code point.

## Detailed Explanation

The first byte pattern determines how many continuation bytes follow.

**Important distinction:** Character length and byte length are not always equal.

## Simple Explanation

Think about this example: English letters use one byte while many other characters need more. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

English letters use one byte while many other characters need more. Understanding the mechanism helps explain why the system behaves this way: The first byte pattern determines how many continuation bytes follow.

## How It Works Internally

1. **Identify the system or input.** English letters use one byte while many other characters need more.
2. **Understand the mechanism.** The first byte pattern determines how many continuation bytes follow.
3. **Check the result and limitations.** Character length and byte length are not always equal.

## Visual Explanation

This diagram shows how **What is UTF-8?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  CH["Character<br/>'A'  'e'  'అ'"] --> CP["Unicode code point<br/>U+0041  U+00E9  U+0C05"]
  CP --> ENC["UTF-8 encoder"]
  ENC --> BY["Bytes<br/>41 | C3 A9 | E0 B0 85<br/>(1 to 4 bytes)"]
  BY --> FILE[("File / network")]
```

## Real-World Example

English letters use one byte while many other characters need more.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is UTF-8** | UTF-8 is a variable-length Unicode encoding using one to four bytes per code point. |
| **Important limitation or related concept** | Character length and byte length are not always equal. |

## Common Mistakes

- Character length and byte length are not always equal.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is UTF-8?
> level: Basic | type: Definition | exp: Fresher

UTF-8 is a variable-length Unicode encoding using one to four bytes per code point.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

The first byte pattern determines how many continuation bytes follow.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Character length and byte length are not always equal. For example, English letters use one byte while many other characters need more.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: The first byte pattern determines how many continuation bytes follow.
3. Describe why this example is useful: English letters use one byte while many other characters need more.

## Summary

- UTF-8 is a variable-length Unicode encoding using one to four bytes per code point.
- Character length and byte length are not always equal.
