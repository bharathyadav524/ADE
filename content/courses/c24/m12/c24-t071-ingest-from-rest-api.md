---
id: c24-t071
title: "Ingest from REST API"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, ingest-from-rest-api]
objectives:
  - "'Ingest from REST API' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t070]
related: [c24-t072, c24-t073, c24-t074]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Ingest from REST API**

## Short Interview Definition

ADF ingests REST APIs with the REST connector in Copy activity, landing JSON responses into the lake.

## Technical Definition

REST linked service: base URL + auth. REST dataset: relative URL. Copy source: method, headers, body, pagination rules, request interval. Sink: JSON or flatten to Parquet via mapping (collectionReference). Web activity is for small calls, not bulk data.

## Detailed Explanation

Land raw JSON first, then flatten in Databricks/data flows for reliability.

## Simple Explanation

Calling a shop on the phone and writing down everything they say.

## Why It Matters

API ingestion is a frequent requirement.

## How It Works Internally

1. Create REST linked service.
2. Create dataset with relative URL.
3. Copy with pagination and headers.
4. Sink JSON to ADLS.

## Visual Explanation

Concept map for **Ingest from REST API**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: REST API Integration"] --> T(["Ingest from REST API"])
  T --> D["What it is<br/>REST linked service: base URL +<br/>auth."]
  T --> W["Why it matters<br/>API ingestion is a frequent<br/>requirement."]
  D --> E["Real example<br/>Daily ingestion of orders from a<br/>SaaS API into ADLS raw."]
  D --> M["Watch out<br/>Using Web activity for large data."]
```

## Real-World Example

Daily ingestion of orders from a SaaS API into ADLS raw.

## Common Mistakes

- Using Web activity for large data.
- No pagination → only first page.

## Troubleshooting

Only 100 rows loaded → pagination not configured.

## Interview Questions

### Q: How to ingest REST API in ADF?
> level: Intermediate | type: Definition

Copy with REST connector, pagination, auth, sink to lake.

### Q: Copy vs Web activity for APIs?
> level: Intermediate | type: Comparison

Copy for bulk data; Web for small calls/control.

### Q: Got only first page?
> level: Basic | type: Troubleshooting

Configure pagination rules.

## Check Your Understanding

<details>
<summary>Which activity for bulk API data?</summary>

**Answer:** Copy.

</details>

## Practice

1. Copy a public API to JSON in ADLS.

## Summary

- REST connector in Copy.
- Land raw JSON.
- Pagination needed.
