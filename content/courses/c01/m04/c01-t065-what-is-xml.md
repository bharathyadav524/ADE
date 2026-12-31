---
id: c01-t065
title: "What is XML?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data, file-formats, xml]
objectives:
  - "Define XML and its structure."
  - "Parse XML with namespaces."
  - "Compare XML with JSON."
prerequisites: [c01-t064]
related: [c01-t066]
glossary:
  - term: "XML"
    definition: "eXtensible Markup Language: a text format that stores data in nested tags with optional attributes."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is XML?**

## Technical Definition

**XML (eXtensible Markup Language)** is a text format that represents data as a tree of **elements** enclosed in start and end **tags** (`<city>Hyderabad</city>`), with optional **attributes** (`<order id="1">`). It must be **well-formed** (one root, properly nested and closed tags) and can be **validated** against a schema (XSD). It supports namespaces to avoid name clashes.

## Simple Explanation

XML is like JSON with labels written as opening and closing tags. More text, but very strict and able to carry rules about what is allowed.

## Why It Matters

Banking, insurance, healthcare (HL7), government and SOAP web services still use XML. Data engineers parse XML feeds into tables in ADF, Spark (spark-xml / native XML reader) or Python.

## How It Works Internally

1. A parser reads the text and checks it is well-formed.
2. It builds a tree (DOM) or streams events (SAX/iterparse) for large files.
3. Elements are found by tag/path (XPath-like).
4. Optional XSD validation checks types and required elements.

## Visual Explanation

![XML uses nested tags and attributes](images/courses/c01/csv-json-xml.svg "XML uses nested tags and attributes")

## Practical Implementation

Try it yourself:

```python
import xml.etree.ElementTree as ET

xml = """<orders>
  <order id="1"><city>Hyderabad</city><amount>500</amount></order>
  <order id="2"><city>Pune</city><amount>300</amount></order>
</orders>"""

root = ET.fromstring(xml)
for o in root.findall("order"):
    print(o.get("id"), o.findtext("city"), int(o.findtext("amount")))

try:
    ET.fromstring("<order><city>Hyd</order>")
except ET.ParseError as e:
    print("Not well-formed:", e)
```

## Expected Output

```output
1 Hyderabad 500
2 Pune 300
Not well-formed: mismatched tag: line 1, column 18
```

## Comparisons

| XML | JSON |
|---|---|
| Tags + attributes | Keys + values |
| Verbose | Compact |
| XSD validation, namespaces | JSON Schema (optional) |
| SOAP, enterprise, documents | REST APIs, modern apps |

## Common Mistakes

- Parsing huge XML files fully into memory — use streaming (`iterparse`).
- Ignoring namespaces, so `findall` returns nothing.
- Parsing untrusted XML with unsafe parsers (XXE attacks) — use hardened libraries like defusedxml.

## Interview Questions

### Q: What is XML?
> level: Basic | type: Definition | exp: Fresher

A markup format that stores data as nested elements in tags with optional attributes, must be well-formed, and can be validated with XSD.

### Q: What is the difference between well-formed and valid XML?
> level: Intermediate | type: Comparison | exp: 1–2 years

Well-formed means it follows XML syntax rules: one root, properly nested and closed tags. Valid means it is well-formed and also matches a schema (XSD/DTD) defining allowed elements and types.

### Q: How would you load a large XML feed into a table?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Stream-parse it (iterparse or Spark XML reader with a rowTag), extract the repeating element into rows, handle namespaces, flatten nested elements, cast types, and write to Parquet/Delta. Validate counts against the source.

## Practice

1. Add a `<status>` element and print it.
2. Parse an XML with a namespace using a namespace map.

## Summary

- XML = **tags, attributes, tree**.
- Well-formed vs valid (XSD).
- Still common in enterprise integrations; stream big files.
