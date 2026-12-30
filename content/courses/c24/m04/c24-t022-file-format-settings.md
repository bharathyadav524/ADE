---
id: c24-t022
title: "File format settings"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, file-format-settings]
objectives:
  - "'File format settings' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t021]
related: [c24-t020, c24-t023]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**File format settings**

## Short Interview Definition

File format settings tell ADF how to read and write formats such as CSV (DelimitedText), Parquet, JSON, Avro, ORC, XML, Excel and Binary.

## Technical Definition

DelimitedText: column delimiter, row delimiter, quote and escape characters, encoding, first row as header, null value, compression. Parquet: compression codec (snappy default). JSON: single document vs array/lines (file pattern). Excel/XML are source-only in Copy. Wrong delimiter/quote settings cause shifted columns.

## Detailed Explanation

Rule: land as Parquet for analytics; read CSV carefully with explicit settings.

**Practical situation:** Vendor CSV with `|` delimiter, UTF-8, header row, values quoted with `"`.

## Simple Explanation

Telling a reader which language and punctuation a letter uses before they read it.

## Why It Matters

Format issues are frequent production errors.

## How It Works Internally

1. Pick dataset format.
2. Set delimiter, header, quote/escape, encoding.
3. Set compression.
4. Preview data.
5. Copy to Parquet.

## Visual Explanation

This diagram shows how **File format settings** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph ROW["Row-based (CSV, Avro)"]
    R1["1, Asha, 500"]
    R2["2, Ravi, 300"]
  end
  subgraph COL["Columnar (Parquet, ORC)"]
    C1["id: 1, 2"]
    C2["name: Asha, Ravi"]
    C3["amount: 500, 300"]
  end
  Q["SUM(amount)"] -->|"reads only amount column"| C3
```

## Comparison Table

| Format | Typical use |
| --- | --- |
| CSV | Vendor/exports |
| JSON | APIs |
| Parquet | Lake landing/analytics |
| Binary | Moving files as-is |

## Real-World Example

A CSV with commas inside address text broke columns until quote character was set to `"`.

## Common Mistakes

- Wrong encoding (Telugu/Hindi text garbled).
- Missing quote/escape settings.
- Not setting first-row-as-header.

## Troubleshooting

'Column count mismatch' errors → check delimiter, quote and escape characters, and row delimiter (CRLF vs LF).

## Interview Questions

### Q: Which formats does ADF support?
> level: Basic | type: Definition

DelimitedText, Parquet, JSON, Avro, ORC, XML, Excel, Binary and more.

### Q: CSV columns shift in some rows. Why?
> level: Intermediate | type: Troubleshooting

Delimiter inside values without proper quote/escape settings.

### Q: Why Parquet for landing?
> level: Basic | type: Definition

Compression, schema and faster analytics.

## Check Your Understanding

<details>
<summary>Which setting fixes garbled non-English characters?</summary>

**Answer:** Encoding (e.g., UTF-8).

</details>

## Practice

1. Read a pipe-delimited file and write Parquet.

## Summary

- Set format options explicitly.
- Parquet for lake.
- Quote/escape/encoding cause most CSV issues.
