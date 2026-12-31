---
id: c01-t119
title: "What is a Database Transaction?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [database, transaction, acid]
objectives:
  - "Define a transaction and ACID."
  - "Use commit and rollback."
  - "Know isolation problems and levels."
prerequisites: [c01-t118]
related: [c01-t120]
glossary:
  - term: "Transaction"
    definition: "A unit of work of one or more operations that the database executes completely or not at all."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Database Transaction?**

## Technical Definition

A **database transaction** is a **logical unit of work** containing one or more operations that must **all succeed or all fail together**. Transactions guarantee **ACID**: **Atomicity** (all or nothing), **Consistency** (rules and constraints remain valid), **Isolation** (concurrent transactions do not see each other's partial work, per the isolation level), **Durability** (committed changes survive crashes, via the transaction log). Controlled with `BEGIN`, `COMMIT`, `ROLLBACK`.

## Simple Explanation

Transferring ₹500: debit Asha and credit Ravi. If the system crashes after the debit, the transaction rolls back so the money is not lost in between.

## Why It Matters

Pipelines rely on transactions to avoid half-loaded tables: load into staging and swap, or use MERGE inside a transaction. **Delta Lake** brings ACID transactions to data lakes, which is a core reason lakehouses exist.

## How It Works Internally

1. `BEGIN` starts the transaction.
2. Each change is written to the **transaction log** before data pages (write-ahead logging).
3. Locks or row versions isolate the changes from other sessions.
4. `COMMIT` makes changes permanent and visible; `ROLLBACK` undoes them using the log.
5. After a crash, recovery replays committed and undoes uncommitted work.

## Visual Explanation

![Commit or rollback](images/courses/c01/transaction-acid.svg "Commit or rollback")

## Practical Implementation

Try it yourself:

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE accounts (name TEXT PRIMARY KEY, balance INT CHECK (balance >= 0))")
db.executemany("INSERT INTO accounts VALUES (?, ?)", [("Asha", 1000), ("Ravi", 200)])
db.commit()

def transfer(src, dst, amount):
    try:
        with db:                                   # BEGIN ... COMMIT or ROLLBACK
            db.execute("UPDATE accounts SET balance = balance + ? WHERE name = ?", (amount, dst))
            db.execute("UPDATE accounts SET balance = balance - ? WHERE name = ?", (amount, src))
        print(f"Transfer {amount}: committed")
    except sqlite3.IntegrityError:
        print(f"Transfer {amount}: rolled back (would go negative)")

transfer("Asha", "Ravi", 500)
transfer("Asha", "Ravi", 900)
print(db.execute("SELECT * FROM accounts ORDER BY name").fetchall())
```

## Expected Output

```output
Transfer 500: committed
Transfer 900: rolled back (would go negative)
[('Asha', 500), ('Ravi', 700)]
```

In the failed transfer, Ravi's credit had already run, but the rollback undid it — atomicity in action. Total money stays 1,200.

## Comparisons

| Isolation level | Prevents |
|---|---|
| Read Uncommitted | Nothing (dirty reads possible) |
| Read Committed (default in SQL Server) | Dirty reads |
| Repeatable Read | + non-repeatable reads |
| Serializable | + phantom reads |
| Snapshot | Readers see a consistent version without blocking writers |

## Common Mistakes

- Long transactions holding locks and blocking others.
- Using `NOLOCK` / read uncommitted for reports and reading half-loaded data.
- Auto-commit per row in bulk loads (very slow) — batch inside transactions.

## Interview Questions

### Q: What is a database transaction?
> level: Basic | type: Definition | exp: Fresher

A logical unit of work of one or more operations that either all complete (commit) or all are undone (rollback), preserving data integrity.

### Q: Explain ACID properties.
> level: Intermediate | type: Conceptual | exp: 1–2 years

Atomicity: all or nothing. Consistency: data moves from one valid state to another respecting constraints. Isolation: concurrent transactions don't interfere. Durability: committed changes survive failures thanks to the log.

### Q: How does Delta Lake provide ACID on a data lake?
> level: Advanced | type: Internal working | exp: 3–4 years

Every write creates new Parquet files and an atomic commit entry in the `_delta_log` transaction log. Readers use the latest committed log version (snapshot isolation), and optimistic concurrency control detects conflicting writes, so partial writes are never visible.

## Practice

1. Make the transfer fail when the destination does not exist.
2. Explain a dirty read with an example.

## Summary

- Transaction = **all or nothing unit**.
- ACID via log, locks/versions.
- Delta Lake brings ACID to lakes.
