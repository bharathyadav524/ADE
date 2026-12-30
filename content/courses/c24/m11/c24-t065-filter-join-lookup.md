---
id: c24-t065
title: "Filter, Join, Lookup"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, filter-join-lookup]
objectives:
  - "'Filter, Join, Lookup' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t064]
related: [c24-t064, c24-t066]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Filter, Join, Lookup**

## Short Interview Definition

Filter keeps rows matching a condition; Join combines two streams on keys; Lookup adds matching columns from a reference stream (left outer style).

## Technical Definition

Join types: inner, left outer, right outer, full outer, custom cross. Broadcast option for small sides. Lookup returns all left rows with matched columns and can flag multiple matches (first/last/any). Exists transformation checks existence.

## Detailed Explanation

Filter early to reduce data; broadcast small dimension tables.

## Simple Explanation

Filter = sieve; Join = matching two lists; Lookup = looking up a price list for each order.

## Why It Matters

Classic transformation question.

## How It Works Internally

1. Filter rows.
2. Join/Lookup with key.
3. Pick broadcast if small.
4. Select columns.

## Visual Explanation

Concept map for **Filter, Join, Lookup**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Mapping Data Flows"] --> T(["Filter, Join, Lookup"])
  T --> D["What it is<br/>Join types: inner, left outer,<br/>right outer, full outer, custom<br/>cross."]
  T --> W["Why it matters<br/>Classic transformation question."]
  D --> E["Real example<br/>Lookup country names for orders<br/>with broadcast join."]
  D --> M["Watch out<br/>Duplicate keys causing row<br/>explosion in joins."]
```

## Real-World Example

Lookup country names for orders with broadcast join.

## Common Mistakes

- Duplicate keys causing row explosion in joins.
- Filtering after big joins.

## Troubleshooting

Row count jumped → duplicates on join key.

## Interview Questions

### Q: Join vs Lookup?
> level: Intermediate | type: Comparison

Join supports all join types; Lookup is left-outer style enrichment with match handling.

### Q: What is broadcast?
> level: Intermediate | type: Definition

Sending small table to all nodes to avoid shuffle.

### Q: Rows doubled after join?
> level: Intermediate | type: Troubleshooting

Duplicate keys on one side.

## Check Your Understanding

<details>
<summary>Where should filters go?</summary>

**Answer:** As early as possible.

</details>

## Practice

1. Join orders and customers with broadcast.

## Summary

- Filter early.
- Join types.
- Lookup enrich.
