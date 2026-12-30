---
id: c12-t027
title: "What is OCR?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-ocr]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t026]
related: [c12-t028]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is OCR?**

## Technical Definition

Optical Character Recognition (OCR) detects text in images or scanned pages and converts it to machine-readable characters, with accuracy dependent on image quality, layout and language.

## Detailed Explanation

Optical Character Recognition (OCR) detects text in images or scanned pages and converts it to machine-readable characters, with accuracy dependent on image quality, layout and language.

**RAG engineering context:** Preserve source IDs, permissions, layout and change tracking when ingesting data.

## Simple Explanation

A scanned incident form is converted into searchable text before chunking.

## Why It Matters

Preserve source IDs, permissions, layout and change tracking when ingesting data. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Optical Character Recognition (OCR) detects text in images or scanned pages and converts it to machine-readable characters, with accuracy dependent on image quality, layout and language.
3. **Result:** A scanned incident form is converted into searchable text before chunking.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is OCR?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  PDF["scanned invoice PDF"] --> OCR["OCR: text + layout"]
  OCR --> MDL["prebuilt invoice model"]
  MDL --> F["fields: vendor, date, total<br/>with confidence"]
  F --> Q{"confidence >= 0.9?"}
  Q -->|"yes"| DB[("ERP / database")]
  Q -->|"no"| HR["human review"]
```

## Real-World Example

A scanned incident form is converted into searchable text before chunking.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is OCR?
> level: Basic | type: Definition

Optical Character Recognition (OCR) detects text in images or scanned pages and converts it to machine-readable characters, with accuracy dependent on image quality, layout and language.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

A scanned incident form is converted into searchable text before chunking.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is ocr?</summary>

**Answer:** Optical Character Recognition (OCR) detects text in images or scanned pages and converts it to machine-readable characters, with accuracy dependent on image quality, layout and language.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Optical Character Recognition (OCR) detects text in images or scanned pages and converts it to machine-readable characters, with accuracy dependent on image quality, layout and language.
- Preserve source IDs, permissions, layout and change tracking when ingesting data.
