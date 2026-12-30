---
id: c01-t086
title: What is a Website?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- web-api-fundamentals
- what-is-a-website
objectives:
- Define what is a website in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t085
related:
- c01-t087
glossary:
- term: What is a Website
  definition: A website is a collection of web-accessible pages and resources.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is a Website?**

## Technical Definition

A website is a collection of web-accessible pages and resources.

## Detailed Explanation

A browser requests documents and assets from a server over HTTP or HTTPS.

**Important distinction:** A static website can work without server-side application code.

## Simple Explanation

Think about this example: A course portal provides lessons and navigation pages. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A course portal provides lessons and navigation pages. Understanding the mechanism helps explain why the system behaves this way: A browser requests documents and assets from a server over HTTP or HTTPS.

## How It Works Internally

1. **Identify the system or input.** A course portal provides lessons and navigation pages.
2. **Understand the mechanism.** A browser requests documents and assets from a server over HTTP or HTTPS.
3. **Check the result and limitations.** A static website can work without server-side application code.

## Visual Explanation

Concept map for **What is a Website?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Web & API Fundamentals"] --> T(["What is a Website?"])
  T --> D["What it is<br/>A website is a collection of<br/>web-accessible pages and<br/>resources."]
  T --> W["Why it matters<br/>A course portal provides lessons<br/>and navigation pages."]
  D --> E["Real example<br/>A course portal provides lessons<br/>and navigation pages."]
  D --> M["Watch out<br/>A static website can work without<br/>server-side application code."]
```

## Real-World Example

A course portal provides lessons and navigation pages.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is a Website** | A website is a collection of web-accessible pages and resources. |
| **Important limitation or related concept** | A static website can work without server-side application code. |

## Common Mistakes

- A static website can work without server-side application code.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is a Website?
> level: Basic | type: Definition | exp: Fresher

A website is a collection of web-accessible pages and resources.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

A browser requests documents and assets from a server over HTTP or HTTPS.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

A static website can work without server-side application code. For example, A course portal provides lessons and navigation pages.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: A browser requests documents and assets from a server over HTTP or HTTPS.
3. Describe why this example is useful: A course portal provides lessons and navigation pages.

## Summary

- A website is a collection of web-accessible pages and resources.
- A static website can work without server-side application code.
