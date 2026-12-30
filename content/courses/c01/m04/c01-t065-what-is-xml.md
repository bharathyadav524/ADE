---
id: c01-t065
title: What is XML?
status: review
sample: false
difficulty: Beginner
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- data-representation
- what-is-xml
objectives:
- Define what is xml in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t064
related:
- c01-t066
glossary:
- term: What is XML
  definition: XML is a markup format representing hierarchical data using elements and attributes.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is XML?**

## Technical Definition

XML is a markup format representing hierarchical data using elements and attributes.

## Detailed Explanation

A parser builds or streams a tree of elements, attributes and text.

**Important distinction:** XML differs from HTML: XML describes structured data while HTML describes web documents.

## Simple Explanation

Think about this example: A configuration file contains nested service settings. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A configuration file contains nested service settings. Understanding the mechanism helps explain why the system behaves this way: A parser builds or streams a tree of elements, attributes and text.

## How It Works Internally

1. **Identify the system or input.** A configuration file contains nested service settings.
2. **Understand the mechanism.** A parser builds or streams a tree of elements, attributes and text.
3. **Check the result and limitations.** XML differs from HTML: XML describes structured data while HTML describes web documents.

## Visual Explanation

Concept map for **What is XML?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Data Representation"] --> T(["What is XML?"])
  T --> D["What it is<br/>XML is a markup format<br/>representing hierarchical data<br/>using elements and attributes."]
  T --> W["Why it matters<br/>A configuration file contains<br/>nested service settings."]
  D --> E["Real example<br/>A configuration file contains<br/>nested service settings."]
  D --> M["Watch out<br/>XML differs from HTML: XML<br/>describes structured data while<br/>HTML describes web documents."]
```

## Real-World Example

A configuration file contains nested service settings.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is XML** | XML is a markup format representing hierarchical data using elements and attributes. |
| **Important limitation or related concept** | XML differs from HTML: XML describes structured data while HTML describes web documents. |

## Common Mistakes

- XML differs from HTML: XML describes structured data while HTML describes web documents.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is XML?
> level: Basic | type: Definition | exp: Fresher

XML is a markup format representing hierarchical data using elements and attributes.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

A parser builds or streams a tree of elements, attributes and text.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

XML differs from HTML: XML describes structured data while HTML describes web documents. For example, A configuration file contains nested service settings.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: A parser builds or streams a tree of elements, attributes and text.
3. Describe why this example is useful: A configuration file contains nested service settings.

## Summary

- XML is a markup format representing hierarchical data using elements and attributes.
- XML differs from HTML: XML describes structured data while HTML describes web documents.
