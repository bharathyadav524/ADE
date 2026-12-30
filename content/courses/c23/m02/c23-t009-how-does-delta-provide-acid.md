---
id: c23-t009
title: "How does Delta provide ACID?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, how-does-delta-provide-acid]
objectives:
  - "Answer 'How does Delta provide ACID?' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t008]
related: [c23-t007, c23-t010, c23-t006]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**How does Delta provide ACID?**

## Short Interview Definition

Delta provides ACID by making each change a single atomic log commit, validating schema and constraints before commit, giving readers snapshot isolation, and storing committed files durably in cloud storage.

## Technical Definition

**Atomicity:** all actions of a transaction are in one log file created atomically. **Consistency:** schema enforcement, NOT NULL and CHECK constraints and protocol rules are validated before commit. **Isolation:** readers use a fixed snapshot version; writers use optimistic concurrency with conflict detection (WriteSerializable by default in Databricks, Serializable optional). **Durability:** committed log and data files are stored in replicated object storage.

## Detailed Explanation

| Letter | Delta mechanism |
| --- | --- |
| A | One log file per transaction; all-or-nothing visibility |
| C | Schema enforcement, constraints, protocol checks before commit |
| I | Snapshot reads; optimistic concurrency for writers |
| D | Commits persisted in durable cloud storage |

Note that Delta transactions are **per table**. A job that writes two tables makes two independent commits; Delta (open source) does not provide multi-table transactions, so cross-table consistency needs pipeline design (for example, publish Gold only after Silver succeeds).

**Practical situation:** A MERGE that updates 2 million rows either appears completely in version 81 or not at all. A dashboard running during the MERGE keeps reading version 80.

## Simple Explanation

When you transfer money by UPI, the debit from your account and the credit to your friend happen together, or neither happens. Others see either the old balances or the new ones, never a half-transfer. Delta gives the same guarantee to table changes.

## Why It Matters

'How does Delta achieve ACID?' is a top Delta interview question. A strong answer maps each letter to a concrete mechanism.

## How It Works Internally

1. Writer reads snapshot version N and writes new data files.
2. Before committing, Delta checks schema, constraints and protocol (Consistency).
3. Delta checks whether commits after N conflict with this transaction (Isolation).
4. Delta atomically creates log file N+1 with all actions (Atomicity).
5. Committed files are stored in replicated cloud storage (Durability).
6. Readers that started earlier continue reading their snapshot.

## Visual Explanation

Concept map for **How does Delta provide ACID?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Delta Lake & Lakehouse Architecture<br/>module: Delta Lake Internals"] --> T(["How does Delta provide ACID?"])
  T --> D["What it is<br/>Atomicity: all actions of a<br/>transaction are in one log file<br/>created atomically."]
  T --> W["Why it matters<br/>'How does Delta achieve ACID?' is<br/>a top Delta interview question."]
  D --> E["Real example<br/>A finance team runs month-end<br/>close while a correction job<br/>updates the same ledger table."]
  D --> M["Watch out<br/>Claiming Delta supports<br/>multi-table transactions."]
```

## Comparison Table

| Isolation level | Meaning in Delta |
| --- | --- |
| WriteSerializable (Databricks default) | Writes are serializable; reads may see a snapshot not equal to any serial order with concurrent writes |
| Serializable | Strongest: reads and writes are serializable; more conflicts |

## Real-World Example

A finance team runs month-end close while a correction job updates the same ledger table. Because of snapshot isolation, the close report reads one consistent version, and the correction appears in the next version.

## Python Syntax and Verified Output

```python
# Atomic visibility: readers see version N until N+1 fully commits
versions = {80: ["f1", "f2"]}
current = 80
def reader():
    return versions[current]
# writer prepares version 81 (files written, not yet committed)
staged = ["f1", "f3", "f4"]
print("during write, reader sees:", reader())
versions[81] = staged     # atomic log commit
current = 81
print("after commit, reader sees:", reader())
```

```text
during write, reader sees: ['f1', 'f2']
after commit, reader sees: ['f1', 'f3', 'f4']
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Common Mistakes

- Claiming Delta supports multi-table transactions. Each table commits separately.
- Saying consistency means 'data is correct'. In ACID it means the commit obeys defined rules (schema, constraints).
- Forgetting that isolation for writers is optimistic, so conflicts are possible.

## Troubleshooting

If downstream Gold tables are inconsistent with Silver after a failure, it is usually because two tables were updated in separate commits and only one succeeded. Make Gold builds idempotent and run them only after the Silver commit is confirmed, or rebuild Gold from a specific Silver version.

## Interview Questions

### Q: How does Delta Lake achieve ACID?
> level: Basic | type: Definition

Atomic single-file log commits, schema/constraint checks, snapshot isolation with optimistic concurrency, and durable cloud storage.

### Q: What isolation levels does Delta support?
> level: Intermediate | type: Definition

WriteSerializable (default on Databricks) and Serializable.

### Q: Does Delta support transactions across multiple tables?
> level: Advanced | type: Definition

Not in open-source Delta; each table has its own log. Cross-table consistency is achieved with pipeline ordering, idempotent rebuilds or platform features.

### Q: What happens to a long-running query while a MERGE commits?
> level: Intermediate | type: Scenario-based

It continues reading the snapshot version it started with; it does not see the MERGE results.

## Check Your Understanding

<details>
<summary>Which ACID property is provided by creating exactly one log file per transaction?</summary>

**Answer:** Atomicity.

</details>

## Practice

1. Map A, C, I, D to Delta mechanisms from memory.
2. Run a long query and a concurrent update on a test table; confirm the query's results.
3. Design a Silver-to-Gold flow that stays consistent if Gold fails.

## Summary

- A = one atomic log commit; C = schema/constraint checks; I = snapshots + optimistic concurrency; D = durable storage.
- Transactions are per table.
- Readers never see half-done writes.
