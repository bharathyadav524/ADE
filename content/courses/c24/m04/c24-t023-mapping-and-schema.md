---
id: c24-t023
title: "Mapping and schema"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, mapping-and-schema]
objectives:
  - "'Mapping and schema' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t022]
related: [c24-t022, c24-t024]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Mapping and schema**

## Short Interview Definition

Mapping tells Copy which source column goes to which sink column and type; schema handling decides how differences are managed.

## Technical Definition

Copy supports default mapping (by name, case-sensitive for some stores), explicit mapping (`translator` TabularTranslator), dynamic mapping via expressions (JSON from a control table), and hierarchical-to-tabular mapping for JSON (collectionReference). Type conversion settings exist (e.g., allowDataTruncation, treatBooleanAsNumber). Schema drift is better handled in data flows.

## Detailed Explanation

In metadata-driven pipelines, store mapping JSON per table in the control table and pass it as `@json(item().mapping)`.

**Practical situation:** Map `cust_nm` → `CustomerName`, `ord_dt` → `OrderDate`.

## Simple Explanation

A translation key: column names in one language mapped to another.

## Why It Matters

Schema mismatch is a common failure in Copy.

## How It Works Internally

1. Import schemas.
2. Map columns explicitly or by name.
3. Set type conversion options.
4. For JSON, set collection reference.
5. Parameterize mapping for reuse.

## Visual Explanation

Concept map for **Mapping and schema**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Copy Activity"] --> T(["Mapping and schema"])
  T --> D["What it is<br/>Copy supports default mapping (by<br/>name, case-sensitive for some<br/>stores), explicit mapping<br/>(translator ..."]
  T --> W["Why it matters<br/>Schema mismatch is a common<br/>failure in Copy."]
  D --> E["Real example<br/>A JSON API array orders was<br/>flattened by setting<br/>collectionReference to $'orders'."]
  D --> M["Watch out<br/>Fixed imported schema in generic<br/>datasets."]
```

## Real-World Example

A JSON API array `orders` was flattened by setting collectionReference to `$['orders']`.

## Platform Syntax Reference

```json
"translator": { "type": "TabularTranslator",
  "mappings": [
    { "source": { "name": "cust_nm" }, "sink": { "name": "CustomerName" } },
    { "source": { "name": "ord_dt" },  "sink": { "name": "OrderDate", "type": "DateTime" } } ] }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Fixed imported schema in generic datasets.
- Relying on name mapping when case differs.

## Troubleshooting

'Column not found' → check case and spaces in names and whether the dataset has a stale imported schema (clear it).

## Interview Questions

### Q: How do you map columns in Copy?
> level: Basic | type: Definition

Default by name or explicit TabularTranslator mappings.

### Q: How do you make mapping dynamic?
> level: Advanced | type: Scenario-based

Store mapping JSON in a control table and pass it with @json().

### Q: How do you flatten JSON in Copy?
> level: Intermediate | type: Definition

Use collectionReference in the mapping.

## Check Your Understanding

<details>
<summary>Which translator type is used for column mapping?</summary>

**Answer:** TabularTranslator.

</details>

## Practice

1. Write a mapping JSON for 3 renamed columns.

## Summary

- Default vs explicit vs dynamic mapping.
- collectionReference flattens JSON.
- Clear stale schemas in generic datasets.
