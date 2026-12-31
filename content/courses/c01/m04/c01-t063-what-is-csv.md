---
id: c01-t063
title: "What is CSV?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data, file-formats, csv]
objectives:
  - "Define CSV and its rules."
  - "Read and write CSV safely."
  - "Avoid common CSV pitfalls."
prerequisites: [c01-t062]
related: [c01-t064]
glossary:
  - term: "CSV"
    definition: "Comma-Separated Values: a plain-text format where each line is a record and fields are separated by a delimiter."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is CSV?**

## Technical Definition

**CSV (Comma-Separated Values)** is a plain-text format where **each line is a record** and **fields are separated by a delimiter**, usually a comma (also `;`, tab or `|`). The first line is often a header. Fields containing the delimiter, quotes or newlines are wrapped in **double quotes**, and quotes inside are doubled (`""`), as described in RFC 4180. CSV has no data types or schema.

## Simple Explanation

CSV is a table written as text: rows on lines, columns separated by commas. Any tool — Excel, Python, SQL loaders — can read it, which is why it is everywhere.

## Why It Matters

CSV is the most common file exchanged with business teams and legacy systems. It is also the source of many bugs: commas inside addresses, different delimiters, encodings, quotes, headers and all values arriving as text.

## How It Works Internally

1. The reader splits the file into lines (respecting quoted newlines).
2. Each line is split on the delimiter, respecting quoted fields.
3. Doubled quotes `""` become one `"`.
4. Values are text; the reader or a schema must convert types.

## Visual Explanation

![CSV represents rows and columns as text](images/courses/c01/csv-json-xml.svg "CSV represents rows and columns as text")

## Practical Implementation

Try it yourself:

```python
import csv, io

data = 'id,name,address,amount\n1,Ravi,"Flat 2, Banjara Hills",500\n2,"Asha ""AK"" K",Pune,300\n'

rows = list(csv.DictReader(io.StringIO(data)))
for r in rows:
    print(r["name"], "|", r["address"], "|", int(r["amount"]) * 2)

print("Naive split breaks:", data.splitlines()[1].split(","))

out = io.StringIO()
csv.writer(out).writerow([3, "Kiran", "Road 1, Hyd", 250])
print("Written:", out.getvalue().strip())
```

## Expected Output

```output
Ravi | Flat 2, Banjara Hills | 1000
Asha "AK" K | Pune | 600
Naive split breaks: ['1', 'Ravi', '"Flat 2', ' Banjara Hills"', '500']
Written: 3,Kiran,"Road 1, Hyd",250
```

The `csv` module handled the comma inside the address and the doubled quotes. A naive `split(",")` produced five pieces instead of four.

## Comparisons

| CSV | Parquet |
|---|---|
| Text, human-readable | Binary |
| No types or schema | Schema and types stored |
| Read whole file | Read only needed columns |
| Larger, slower | Compressed, fast for analytics |

## Common Mistakes

- Splitting lines with `split(",")` instead of a CSV parser.
- Ignoring encoding and BOM issues.
- Letting Excel convert IDs to numbers or dates (e.g., `00123` → `123`).
- Header row read as data, or data read as header.

## Interview Questions

### Q: What is a CSV file?
> level: Basic | type: Definition | exp: Fresher

A plain-text file where each line is a record and fields are separated by a delimiter, usually a comma, often with a header row.

### Q: How does CSV handle commas inside values?
> level: Intermediate | type: Internal working | exp: 1–2 years

The field is enclosed in double quotes: `"Flat 2, Banjara Hills"`. A double quote inside a quoted field is written as two double quotes.

### Q: What issues do you face loading CSVs in Spark and how do you handle them?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

Wrong delimiter, header handling, quotes/escapes, multiline values, encoding, and inferred types. Set options explicitly (`header`, `sep`, `quote`, `escape`, `multiLine`, `encoding`), supply a schema, and capture bad records with `mode` = `PERMISSIVE` and a corrupt-record column.

## Practice

1. Write a CSV with a tab delimiter and read it back.
2. Read a CSV with a multiline address field.

## Summary

- CSV = **text rows + delimiter**, no types.
- Quote fields with commas/newlines; double inner quotes.
- Always use a real CSV parser and explicit options.
