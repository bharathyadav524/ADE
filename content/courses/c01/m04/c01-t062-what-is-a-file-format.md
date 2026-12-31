---
id: c01-t062
title: "What is a File Format?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data, file-formats]
objectives:
  - "Define a file format."
  - "Compare text and binary, row and column formats."
  - "Choose a format for a use case."
prerequisites: [c01-t061]
related: [c01-t063]
glossary:
  - term: "File format"
    definition: "A standard way of arranging bytes in a file so programs know how to read and write the data."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a File Format?**

## Technical Definition

A **file format** is a standard that defines **how data is arranged as bytes inside a file** — its structure, encoding, metadata and sometimes compression — so programs can read and write it consistently. Formats can be **text** (CSV, JSON, XML) or **binary** (Parquet, Avro, ORC, PNG), and data formats can be **row-oriented** (CSV, Avro) or **column-oriented** (Parquet, ORC).

## Simple Explanation

A file extension like `.csv` is only a label. The format is the real agreement about what is inside, like a form layout everyone agrees to fill the same way.

## Why It Matters

Format choice changes cost and speed dramatically. Analytics on Parquet reads only needed columns with compression; CSV must be read fully and parsed as text. Delta Lake adds a transaction log on top of Parquet. Interviewers often ask "CSV vs Parquet".

## How It Works Internally

1. A program checks the format by extension and/or **magic bytes** at the start of the file (Parquet files start with `PAR1`).
2. It reads headers/metadata (schema, row groups) if the format has them.
3. It decodes the content: parse text or decode binary encodings.
4. Column formats store each column together, enabling **column pruning** and better compression.

## Visual Explanation

![Row vs column file layout](images/courses/c01/row-vs-column.svg "Row vs column file layout")

## Practical Implementation

Try it yourself:

```python
import csv, json, io, gzip

rows = [{"id": i, "city": "Hyderabad", "amount": 500} for i in range(1000)]

csv_buf = io.StringIO()
w = csv.DictWriter(csv_buf, fieldnames=["id", "city", "amount"]); w.writeheader(); w.writerows(rows)
csv_bytes = csv_buf.getvalue().encode()
json_bytes = json.dumps(rows).encode()

print("CSV bytes :", len(csv_bytes))
print("JSON bytes:", len(json_bytes))
print("CSV gzip  :", len(gzip.compress(csv_bytes)))
print("Magic bytes example - gzip starts with:", gzip.compress(b"x")[:2].hex())
```

## Expected Output

```output
CSV bytes : 18906
JSON bytes: 48890
CSV gzip  : 2248
Magic bytes example - gzip starts with: 1f8b
```

JSON repeats field names in every record, so it is larger than CSV. Compression shrinks repetitive data greatly — columnar formats like Parquet compress even better because similar values sit together.

## Comparisons

| Format | Type | Schema | Best for |
|---|---|---|---|
| CSV | Text, row | None (header only) | Simple exchange, Excel |
| JSON | Text, nested | Self-describing | APIs, events |
| XML | Text, nested | XSD optional | Legacy/enterprise integration |
| Avro | Binary, row | Embedded | Streaming (Kafka), writes |
| Parquet | Binary, column | Embedded | Analytics, data lakes |

## Common Mistakes

- Trusting the file extension instead of the actual content.
- Using CSV for large analytics datasets.
- Not recording schema for formats that do not store it.

## Interview Questions

### Q: What is a file format?
> level: Basic | type: Definition | exp: Fresher

A standard for how data is arranged as bytes in a file, including structure, encoding and metadata, so programs can read and write it.

### Q: What is the difference between row and columnar formats?
> level: Intermediate | type: Comparison | exp: 1–2 years

Row formats (CSV, Avro) store complete records together — good for writing and reading full rows. Columnar formats (Parquet, ORC) store each column together — good for analytics that read few columns, with better compression and column pruning.

### Q: Why is Parquet preferred over CSV in data lakes?
> level: Intermediate | type: Production engineering | exp: 1–2 years

Parquet is columnar, compressed, stores schema and types, and has statistics for predicate pushdown. Queries read only needed columns and row groups, so they are much faster and cheaper than parsing full CSV text.

## Practice

1. Compare CSV and JSON size for 10,000 rows.
2. Check the first 4 bytes of a Parquet file you have.

## Summary

- A file format = **agreed byte layout**.
- Text vs binary; row vs column.
- Parquet for analytics, CSV/JSON for exchange.
