---
id: c01-t054
title: "What is Semi-Structured Data?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data, semi-structured, json]
objectives:
  - "Define semi-structured data."
  - "Read nested JSON and flatten it."
  - "Explain schema-on-read."
prerequisites: [c01-t053]
related: [c01-t055]
glossary:
  - term: "Semi-structured data"
    definition: "Data that has structure through tags or keys but no fixed table schema; records may differ and nest."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Semi-Structured Data?**

## Technical Definition

**Semi-structured data** has some organization — **keys, tags or markers** that describe the data — but does **not** follow a rigid table schema. Records can have different fields and nested objects or arrays. Examples: JSON, XML, YAML, Avro, log lines with key=value pairs, NoSQL documents.

## Simple Explanation

It is like customer profiles where one person has two phone numbers and another has none, but every value is still labelled ("phone", "email"), so you can find it.

## Why It Matters

APIs return JSON, event streams carry JSON/Avro, and configuration is YAML. Data engineers must **parse, flatten and type** semi-structured data before it is useful for analytics. Spark, Synapse and Snowflake have JSON functions for this.

## How It Works Internally

1. Each record carries its own field names (**self-describing**).
2. Fields can be optional, nested objects or arrays.
3. A schema is applied when reading (**schema-on-read**), not when writing.
4. Flattening turns nested paths (`customer.address.city`) into columns; arrays are exploded into rows.

## Visual Explanation

![Semi-structured data has keys but no fixed table](images/courses/c01/data-structure-types.svg "Semi-structured data has keys but no fixed table")

## Practical Implementation

Try it yourself:

```python
import json

payload = """[
 {"id": 1, "customer": {"name": "Asha", "city": "Hyderabad"}, "items": ["pen", "book"]},
 {"id": 2, "customer": {"name": "Ravi"}, "items": []}
]"""

for order in json.loads(payload):
    city = order["customer"].get("city", "UNKNOWN")
    for item in order["items"] or [None]:
        print(order["id"], order["customer"]["name"], city, item)
```

## Expected Output

```output
1 Asha Hyderabad pen
1 Asha Hyderabad book
2 Ravi UNKNOWN None
```

Order 2 has no city and no items, yet it parsed fine — the reader had to handle missing keys (`get`) and empty arrays.

## Comparisons

| Schema-on-write | Schema-on-read |
|---|---|
| Schema enforced when storing | Schema applied when reading |
| Relational database | Data lake with JSON files |
| Bad data rejected early | Bad data found later |

## Common Mistakes

- Using `order["city"]` without handling missing keys → `KeyError`.
- Exploding arrays and accidentally dropping records with empty arrays (use outer explode).
- Letting schema inference pick types from a sample; types can change across files.

## Interview Questions

### Q: What is semi-structured data?
> level: Basic | type: Definition | exp: Fresher

Data with organizing keys or tags but no fixed table schema, where records may differ and contain nested objects or arrays — e.g., JSON, XML, Avro.

### Q: What is schema-on-read?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Data is stored as-is and a schema is applied when it is read or queried. It allows flexible ingestion into data lakes but pushes validation to read time.

### Q: How do you flatten nested JSON in Spark?
> level: Intermediate | type: Coding | exp: 1–2 years

Read JSON into a DataFrame, select nested fields with dot notation (`col("customer.city")`), and use `explode` (or `explode_outer` to keep empty arrays) to turn arrays into rows. Define an explicit schema for stability.

## Practice

1. Add an `address.pin` field to one record and print it safely.
2. Count how many orders have no items.

## Summary

- Semi-structured = **keys/tags, flexible, nested**.
- Schema-on-read; must be parsed and flattened.
- JSON from APIs is the most common example.
