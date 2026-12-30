---
id: c17-t031
title: "What is idempotency?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, what-is-idempotency]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t030]
related: [c17-t032]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**What is idempotency?**

## Technical Definition

Idempotency means repeated execution with the same logical input produces the same final state after the first successful application.

## Detailed Explanation

Stable business keys, merge/upsert logic and deduplication prevent retries from adding duplicate records.

**How the concept is applied:** Running the order_id=101 load twice leaves one final order row.

## Simple Explanation

Running the order_id=101 load twice leaves one final order row. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

Idempotency means repeated execution with the same logical input produces the same final state after the first successful application. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** Running the order_id=101 load twice leaves one final order row.
2. **Mechanism:** Stable business keys, merge/upsert logic and deduplication prevent retries from adding duplicate records.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Visual Explanation

This diagram shows how **What is idempotency?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  RUN1["run 1 for date 2026-12-01"] --> W["overwrite partition / MERGE on key"]
  RUN2["re-run same date"] --> W
  W --> T[("table: same result, no duplicates")]
```

## Worked Example Table

| Input or component | Operation | Result |
|---|---|---|
| What is idempotency? | Stable business keys, merge/upsert logic and deduplication prevent retries from adding duplicate records. | Running the order_id=101 load twice leaves one final order row. |

## Real-World Example

Running the order_id=101 load twice leaves one final order row.

## Practical Syntax and Verified Output

```python
orders=[{"id":1,"amount":10},{"id":1,"amount":10}]
print(len({r["id"]:r for r in orders}))
```

**Executed output:**

```text
1
```

## SQL Syntax and Verified Output

```sql
CREATE TABLE Orders(id INTEGER PRIMARY KEY,amount INTEGER); INSERT INTO Orders VALUES(1,50) ON CONFLICT(id) DO UPDATE SET amount=excluded.amount; INSERT INTO Orders VALUES(1,50) ON CONFLICT(id) DO UPDATE SET amount=excluded.amount; SELECT COUNT(*) FROM Orders;
```

**Executed with SQLite:**

```text
1
```

## Common Mistakes

- Assuming that moving records guarantees their accuracy or completeness.
- Ignoring schema evolution, retries or duplicate records.
- Confusing a conceptual architecture with a particular product implementation.

## Troubleshooting

Start with the input and expected output in this lesson. Inspect record counts, schema, relevant keys, permissions and logs. Test the transformation or retrieval step on a small dataset, then rerun safely after identifying the cause.

## Interview Questions

### Q: What is idempotency?
> level: Basic | type: Definition

Idempotency means repeated execution with the same logical input produces the same final state after the first successful application.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Stable business keys, merge/upsert logic and deduplication prevent retries from adding duplicate records.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

Running the order_id=101 load twice leaves one final order row.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** Idempotency means repeated execution with the same logical input produces the same final state after the first successful application. **Example:** Running the order_id=101 load twice leaves one final order row.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- Idempotency means repeated execution with the same logical input produces the same final state after the first successful application.
- Stable business keys, merge/upsert logic and deduplication prevent retries from adding duplicate records.
