---
id: c24-t069
title: "Alter row"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, alter-row]
objectives:
  - "'Alter row' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t068]
related: [c24-t060, c24-t063]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Alter row**

## Short Interview Definition

Alter Row marks each row for insert, update, upsert or delete so the sink can apply database operations.

## Technical Definition

Policies like `Upsert if true()`, `Delete if op=='D'`. Sink must allow those methods and define key columns. Works with SQL, Delta, Cosmos DB etc.

## Detailed Explanation

Used for CDC apply and SCD type 1.

## Simple Explanation

Putting a sticker on each row saying 'add', 'change' or 'remove'.

## Why It Matters

Data flow write operations question.

## How It Works Internally

1. Add Alter Row with conditions.
2. Enable methods in sink.
3. Set keys.
4. Run.

## Visual Explanation

Concept map for **Alter row**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Mapping Data Flows"] --> T(["Alter row"])
  T --> D["What it is<br/>Policies like Upsert if true(),<br/>Delete if op=='D'."]
  T --> W["Why it matters<br/>Data flow write operations<br/>question."]
  D --> E["Real example<br/>CDC changes applied to Delta<br/>Silver table."]
  D --> M["Watch out<br/>Sink methods not enabled."]
```

## Real-World Example

CDC changes applied to Delta Silver table.

## Platform Syntax Reference

```text
Upsert if: op != 'D'
Delete if: op == 'D'
```

**Not executed:** Data flow expression / reference, not executable alone.

## Common Mistakes

- Sink methods not enabled.
- Missing keys.

## Troubleshooting

Rows inserted not updated → sink 'allow upsert' disabled or keys wrong.

## Interview Questions

### Q: What is Alter Row?
> level: Basic | type: Definition

Marks rows for insert/update/upsert/delete.

### Q: Requirements for updates?
> level: Intermediate | type: Definition

Sink methods enabled and key columns.

### Q: Apply CDC deletes?
> level: Advanced | type: Scenario-based

Alter Row delete if op=='D'.

## Check Your Understanding

<details>
<summary>What else must be set in sink?</summary>

**Answer:** Allowed methods and keys.

</details>

## Practice

1. Upsert and delete with Alter Row.

## Summary

- Row-level operations.
- Sink settings + keys.
- CDC apply.
