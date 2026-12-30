---
id: c17-t030
title: "What is data transformation?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, what-is-data-transformation]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t029]
related: [c17-t031]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**What is data transformation?**

## Technical Definition

A data transformation changes the representation, structure or values of records using parsing, filtering, joining, deduplication or aggregation.

## Detailed Explanation

A transformation applies deterministic rules to input columns and produces validated output columns.

**How the concept is applied:** Convert qty=2 and price=50 into amount=100, then group by customer.

## Simple Explanation

Convert qty=2 and price=50 into amount=100, then group by customer. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

A data transformation changes the representation, structure or values of records using parsing, filtering, joining, deduplication or aggregation. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** Convert qty=2 and price=50 into amount=100, then group by customer.
2. **Mechanism:** A transformation applies deterministic rules to input columns and produces validated output columns.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Worked Example Table

| Input or component | Operation | Result |
|---|---|---|
| What is data transformation? | A transformation applies deterministic rules to input columns and produces validated output columns. | Convert qty=2 and price=50 into amount=100, then group by customer. |

## Visual Explanation

Concept map for **What is data transformation?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Engineering Fundamentals<br/>module: Data Processing Concepts"] --> T(["What is data transformation?"])
  T --> D["What it is<br/>A data transformation changes the<br/>representation, structure or<br/>values of records using parsing,<br/>filtering, joining ..."]
  T --> W["Why it matters<br/>A data transformation changes the<br/>representation, structure or<br/>values of records using parsing<br/>..."]
  D --> E["Real example<br/>Convert qty=2 and price=50 into<br/>amount=100, then group by<br/>customer."]
  D --> M["Watch out<br/>Assuming that moving records<br/>guarantees their accuracy or<br/>completeness."]
```

## Real-World Example

Convert qty=2 and price=50 into amount=100, then group by customer.

## Practical Syntax and Verified Output

```python
rows=[{"qty":2,"price":50},{"qty":3,"price":20}]
print([r["qty"]*r["price"] for r in rows])
```

**Executed output:**

```text
[100, 60]
```

## SQL Syntax and Verified Output

```sql
CREATE TABLE Orders(qty INTEGER,price INTEGER); INSERT INTO Orders VALUES(2,50),(3,20); SELECT qty*price AS amount FROM Orders;
```

**Executed with SQLite:**

```text
100
60
```

## Common Mistakes

- Assuming that moving records guarantees their accuracy or completeness.
- Ignoring schema evolution, retries or duplicate records.
- Confusing a conceptual architecture with a particular product implementation.

## Troubleshooting

Start with the input and expected output in this lesson. Inspect record counts, schema, relevant keys, permissions and logs. Test the transformation or retrieval step on a small dataset, then rerun safely after identifying the cause.

## Interview Questions

### Q: What is data transformation?
> level: Basic | type: Definition

A data transformation changes the representation, structure or values of records using parsing, filtering, joining, deduplication or aggregation.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

A transformation applies deterministic rules to input columns and produces validated output columns.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

Convert qty=2 and price=50 into amount=100, then group by customer.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** A data transformation changes the representation, structure or values of records using parsing, filtering, joining, deduplication or aggregation. **Example:** Convert qty=2 and price=50 into amount=100, then group by customer.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- A data transformation changes the representation, structure or values of records using parsing, filtering, joining, deduplication or aggregation.
- A transformation applies deterministic rules to input columns and produces validated output columns.
