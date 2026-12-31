---
id: c01-t051
title: "What is Data?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data, fundamentals]
objectives:
  - "Define data."
  - "Classify data by type and source."
  - "Recognize data quality issues early."
prerequisites: [c01-t050]
related: [c01-t052]
glossary:
  - term: "Data"
    definition: "Raw facts and measurements — numbers, text, dates, images, events — recorded without interpretation."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Data?**

## Technical Definition

**Data** is a collection of **raw facts, measurements or observations** — numbers, text, dates, images, sensor readings or events — recorded in a form that can be stored and processed by a computer. By itself it has little meaning until it is organized and given context.

## Simple Explanation

"500", "Hyderabad", "2026-12-31" are data. Alone they do not tell a story. Put together as "Hyderabad sold ₹500 on 31 Dec" they start becoming useful.

## Why It Matters

Data engineering is the discipline of **moving, storing, cleaning and modelling data** so that analysts, applications and AI models can trust it. Understanding data types, sources and quality is the foundation of every pipeline.

## How It Works Internally

1. Data is **generated** by applications (orders), devices (IoT), people (forms) and logs.
2. It is **captured** in databases, files or event streams.
3. It is **stored** as bytes using formats and encodings.
4. It is **processed** — cleaned, joined, aggregated — to become information.

## Visual Explanation

![From raw data to decisions](images/courses/c01/data-to-information.svg "From raw data to decisions")

## Practical Implementation

Try it yourself:

```python
raw = ["500", "Hyderabad", "2026-12-31", "", "abc"]

for value in raw:
    if value == "":
        kind = "missing"
    elif value.isdigit():
        kind = "numeric"
    elif value[:4].isdigit() and value.count("-") == 2:
        kind = "date-like"
    else:
        kind = "text"
    print(repr(value), "->", kind)
```

## Expected Output

```output
'500' -> numeric
'Hyderabad' -> text
'2026-12-31' -> date-like
'' -> missing
'abc' -> text
```

## Comparisons

| Quantitative data | Qualitative data |
|---|---|
| Numbers you can measure | Categories / descriptions |
| amount, temperature, count | city, product name, feedback text |
| Sum, average | Count, group |

## Common Mistakes

- Assuming source data is correct — always profile it (nulls, duplicates, ranges).
- Throwing away raw data after transforming it; keep a raw copy for reprocessing.
- Ignoring units and time zones (₹ vs $, IST vs UTC).

## Interview Questions

### Q: What is data?
> level: Basic | type: Definition | exp: Fresher

Raw facts, measurements or observations — numbers, text, dates, images, events — stored so a computer can process them. It becomes information after processing and context.

### Q: What are the common sources of data in a company?
> level: Basic | type: Conceptual | exp: Fresher

Transactional databases (orders, payments), SaaS apps (CRM, HR), files (CSV/Excel), APIs, application logs, IoT/sensor streams and third-party datasets.

### Q: What checks do you do when you first receive a new dataset?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Row count, schema and data types, null percentage per column, duplicate keys, value ranges and formats (dates, emails), distinct values of categories and comparison with the source system totals.

## Practice

1. List five data items your phone generates every day.
2. Profile a small CSV: count rows, nulls and distinct cities.

## Summary

- Data = **raw facts** without context.
- It is generated, captured, stored and processed.
- Quality checks start the moment data arrives.
