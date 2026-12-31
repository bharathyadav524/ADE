---
id: c01-t064
title: "What is JSON?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data, file-formats, json]
objectives:
  - "Define JSON and its data types."
  - "Parse and generate JSON."
  - "Use JSON Lines for big data."
prerequisites: [c01-t063]
related: [c01-t065]
glossary:
  - term: "JSON"
    definition: "JavaScript Object Notation: a text format for data using key/value objects and arrays."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is JSON?**

## Technical Definition

**JSON (JavaScript Object Notation)** is a lightweight, text-based data format built from **objects** (`{"key": value}`), **arrays** (`[...]`), and values that are **strings, numbers, true/false or null**. Keys must be double-quoted strings. JSON is language-independent, self-describing and supports nesting. It must be UTF-8 encoded.

## Simple Explanation

JSON is a labelled parcel: every value has a name, and parcels can contain smaller parcels. It is the language APIs use to send data.

## Why It Matters

Almost every REST API, event stream and many config files use JSON. ADF pipeline definitions and ARM templates are JSON. For big data, **JSON Lines** (one JSON object per line) lets Spark split and process files in parallel.

## How It Works Internally

1. A serializer converts in-memory objects to JSON text (`json.dumps`).
2. The text is sent over HTTP or written to a file.
3. A parser reads the text and builds objects/dicts/arrays (`json.loads`).
4. Types map: JSON object → Python dict, array → list, null → None, true → True.

## Visual Explanation

![JSON uses keys, values and nesting](images/courses/c01/csv-json-xml.svg "JSON uses keys, values and nesting")

## Practical Implementation

Try it yourself:

```python
import json

order = {"id": 101, "paid": True, "coupon": None,
         "customer": {"name": "Asha", "city": "Hyderabad"},
         "items": [{"sku": "PEN", "qty": 2}, {"sku": "BOOK", "qty": 1}]}

text = json.dumps(order)
print(text)
back = json.loads(text)
print("City:", back["customer"]["city"], "| Items:", len(back["items"]))

jsonl = "\n".join(json.dumps({"id": i, "amount": i * 100}) for i in range(1, 4))
print(jsonl)
print("Total:", sum(json.loads(line)["amount"] for line in jsonl.splitlines()))
```

## Expected Output

```output
{"id": 101, "paid": true, "coupon": null, "customer": {"name": "Asha", "city": "Hyderabad"}, "items": [{"sku": "PEN", "qty": 2}, {"sku": "BOOK", "qty": 1}]}
City: Hyderabad | Items: 2
{"id": 1, "amount": 100}
{"id": 2, "amount": 200}
{"id": 3, "amount": 300}
Total: 600
```

## Comparisons

| JSON | XML |
|---|---|
| Objects and arrays | Elements and attributes |
| Shorter, easy to read | More verbose |
| Native in JavaScript, REST APIs | SOAP, legacy, documents |
| Schema optional (JSON Schema) | Schema with XSD |

## Common Mistakes

- Single quotes or trailing commas — invalid JSON.
- Large single JSON arrays in data lakes — use JSON Lines.
- Floating-point precision loss for big numbers/money — send as strings or decimals.

## Interview Questions

### Q: What is JSON?
> level: Basic | type: Definition | exp: Fresher

A lightweight text format for data using key/value objects and arrays with strings, numbers, booleans and null; widely used in APIs.

### Q: What is the difference between json.load and json.loads?
> level: Basic | type: Comparison | exp: Fresher

`json.loads` parses a JSON string; `json.load` reads and parses from a file object. Likewise `dumps` returns a string and `dump` writes to a file.

### Q: What is JSON Lines and why is it useful for big data?
> level: Intermediate | type: Production engineering | exp: 1–2 years

A format with one complete JSON object per line. Files can be split by lines and processed in parallel, appended easily and streamed, unlike one large JSON array that must be parsed whole.

## Practice

1. Pretty-print the order with `indent=2`.
2. Convert a list of dicts to JSON Lines and back.

## Summary

- JSON = **objects, arrays, simple values**, UTF-8 text.
- Standard for APIs and configs.
- Use **JSON Lines** for large datasets.
