---
id: c24-t064
title: "Derived column"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, derived-column]
objectives:
  - "'Derived column' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t063]
related: [c24-t061]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Derived column**

## Short Interview Definition

Derived Column creates new columns or changes existing ones using expressions.

## Technical Definition

Data flow expressions like `upper(name)`, `toDate(order_dt,'yyyyMMdd')`, `iif(isNull(x),0,x)`, `concat()`, `trim()`. Column patterns can apply rules to many columns ($$).

## Detailed Explanation

Use for cleaning, type conversion, flags.

## Simple Explanation

Adding a calculated column in Excel.

## Why It Matters

Most used transformation.

## How It Works Internally

1. Add derived column.
2. Write expression.
3. Preview.

## Visual Explanation

Concept map for **Derived column**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Mapping Data Flows"] --> T(["Derived column"])
  T --> D["What it is<br/>Data flow expressions like<br/>upper(name),<br/>toDate(order_dt,'yyyyMMdd'),<br/>iif(isNull(x),0,x), concat(),<br/>trim()."]
  T --> W["Why it matters<br/>Most used transformation."]
  D --> E["Real example<br/>Clean names and dates for 10M<br/>rows."]
  D --> M["Watch out<br/>Wrong date pattern gives nulls."]
```

## Real-World Example

Clean names and dates for 10M rows.

## Platform Syntax Reference

```text
amount_inr = iif(isNull(amount), 0.0, toDouble(amount))
customer_name = trim(upper(customer_name))
order_date = toDate(order_dt, 'yyyyMMdd')
```

**Not executed:** Data flow expression / reference, not executable alone.

## Common Mistakes

- Wrong date pattern gives nulls.
- Overwriting raw column needed later.

## Troubleshooting

Nulls after conversion → check format patterns.

## Interview Questions

### Q: What does Derived Column do?
> level: Basic | type: Definition

Adds or modifies columns using expressions.

### Q: Apply trim to all string columns?
> level: Intermediate | type: Scenario-based

Column pattern with type == 'string'.

### Q: Conversion returns null?
> level: Intermediate | type: Troubleshooting

Format mismatch.

## Check Your Understanding

<details>
<summary>Function for if-else?</summary>

**Answer:** iif.

</details>

## Practice

1. Derive 3 cleaned columns.

## Summary

- Add/modify columns.
- Expressions.
- Column patterns.
