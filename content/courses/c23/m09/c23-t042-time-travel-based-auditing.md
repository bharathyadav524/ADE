---
id: c23-t042
title: "Time-travel based auditing"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, time-travel-based-auditing]
objectives:
  - "Answer 'Time-travel based auditing' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t041]
related: [c23-t017, c23-t019, c23-t039]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Time-travel based auditing**

## Short Interview Definition

Time-travel based auditing uses Delta history and version queries to prove what data looked like at a point in time, who changed it, and exactly which rows changed between versions.

## Technical Definition

Building blocks: `DESCRIBE HISTORY` (who, when, operation, metrics), `VERSION AS OF` / `TIMESTAMP AS OF` (point-in-time state), `EXCEPT` diffs or Change Data Feed (row-level changes), and Unity Catalog audit logs (who read what). Retention must match audit needs: raise `delta.logRetentionDuration` and `delta.deletedFileRetentionDuration` (for example 90–365 days) on audited tables, or capture snapshots with `DEEP CLONE` / export history and CDF into permanent audit tables for long-term retention.

## Detailed Explanation

Typical audit questions and how to answer them:

| Question | Tool |
| --- | --- |
| What did the ledger look like at quarter end? | `TIMESTAMP AS OF '2026-09-30 23:59:59'` |
| Who changed it after quarter end? | `DESCRIBE HISTORY` filtered by time |
| Which rows changed? | CDF between versions, or EXCEPT diffs |
| Who read it? | Unity Catalog audit logs / system tables |

Limits: time travel depends on retention, and costs grow with retained files. For multi-year regulation (for example financial records), combine time travel for recent periods with permanent snapshots (deep clones at each period close) and an audit table of history and changes.

**Practical situation:** At every month end, a finance job records the Delta version of `gold_finance.ledger`, creates a deep clone `ledger_2026_11_close`, and saves DESCRIBE HISTORY rows to `audit.ledger_history`.

## Simple Explanation

It is like keeping a photocopy of the account book at the end of each month, plus a register of every correction with the name of the person and the time. Auditors can check both.

## Why It Matters

Regulated industries (banking, healthcare, insurance) need provable history. This project shows you can design auditability, not just pipelines.

## How It Works Internally

1. Set retention on audited tables to cover the audit window.
2. At each period close, record the version number and optionally deep clone the table.
3. Export DESCRIBE HISTORY (and CDF) to an append-only audit table regularly.
4. To answer an audit question, query the version/timestamp state and the changes between versions.
5. Use Unity Catalog audit logs for read access evidence.

## Visual Explanation

```mermaid
flowchart TB
  L["gold_finance.ledger"] -->|"month-end job"| V["Record version: v1840"]
  L -->|"DEEP CLONE"| C["ledger_2026_11_close<br/>permanent snapshot"]
  L -->|"daily export"| H["audit.ledger_history<br/>DESCRIBE HISTORY rows"]
  L -->|"CDF"| CH["audit.ledger_changes<br/>row-level changes"]
  Q["Auditor question"] --> V
  Q --> H
  Q --> CH
  Q --> UC["Unity Catalog audit logs<br/>who read the data"]
```

## Comparison Table

| Need | Short term (days to months) | Long term (years) |
| --- | --- | --- |
| Point-in-time state | Time travel | Deep clone snapshots |
| Who changed | DESCRIBE HISTORY | Exported history table |
| What changed | CDF / EXCEPT | Exported change table |
| Who read | UC audit logs | Archived audit logs |

## Real-World Example

During a regulatory review, an NBFC showed the exact loan-book state on the reporting date, listed all 14 corrections made afterwards with user and time, and showed the changed rows, all within a day using version queries and the history audit table.

## Python Syntax and Verified Output

```python
versions = {
    1838: {"L1": 50000, "L2": 72000},
    1840: {"L1": 50000, "L2": 72000, "L3": 15000},   # month-end close
    1843: {"L1": 50000, "L2": 70500, "L3": 15000},   # correction after close
}
history = [{"version": 1843, "user": "svc-adjustments", "operation": "UPDATE", "ts": "2026-12-02 11:20"}]
def diff(v_old, v_new):
    a, b = versions[v_old], versions[v_new]
    return {k: (a.get(k), b.get(k)) for k in set(a) | set(b) if a.get(k) != b.get(k)}
print("state at close (v1840):", versions[1840])
print("changes after close:", diff(1840, 1843))
print("who changed:", history[0]["user"], history[0]["operation"], history[0]["ts"])
```

```text
state at close (v1840): {'L1': 50000, 'L2': 72000, 'L3': 15000}
changes after close: {'L2': (72000, 70500)}
who changed: svc-adjustments UPDATE 2026-12-02 11:20
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
ALTER TABLE prod.gold_finance.ledger SET TBLPROPERTIES (
  'delta.logRetentionDuration' = 'interval 365 days',
  'delta.deletedFileRetentionDuration' = 'interval 365 days',
  'delta.enableChangeDataFeed' = 'true');

-- Month-end snapshot
CREATE OR REPLACE TABLE prod.audit.ledger_2026_11_close DEEP CLONE prod.gold_finance.ledger;

-- State at quarter end and changes since
SELECT * FROM prod.gold_finance.ledger TIMESTAMP AS OF '2026-09-30 23:59:59';
SELECT * FROM table_changes('prod.gold_finance.ledger', 1841)
WHERE _change_type IN ('update_postimage', 'delete', 'insert');

-- Persist history
INSERT INTO prod.audit.ledger_history
SELECT * FROM (DESCRIBE HISTORY prod.gold_finance.ledger) WHERE version > 1840;
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Relying on default 30-day log and 7-day data retention for yearly audits.
- Using shallow clones as permanent audit snapshots (they still depend on source files).
- Not recording the exact version used for each regulatory report.

## Troubleshooting

If an auditor asks for a date beyond retention, time travel will fail; use the closest deep-clone snapshot and exported history/CDF. Going forward, align retention properties and snapshot schedule with the regulation's retention period, and monitor storage cost.

## Interview Questions

### Q: How can Delta support auditing?
> level: Basic | type: Definition

Through DESCRIBE HISTORY (who/when/what), time travel (point-in-time state), CDF (row changes) and Unity Catalog audit logs (who read).

### Q: Why is time travel alone not enough for 7-year audits?
> level: Intermediate | type: Scenario-based

Retention defaults are short and long retention is costly; use deep-clone snapshots and exported history/changes for long-term evidence.

### Q: Deep clone vs shallow clone for audit snapshots?
> level: Advanced | type: Comparison

Deep clone copies data and metadata, independent of the source; shallow clone copies only metadata and depends on source files, which VACUUM can remove.

### Q: How do you prove which data a report used?
> level: Advanced | type: Scenario-based

Record the table version in the report run metadata, and keep that version available via retention or a snapshot.

## Check Your Understanding

<details>
<summary>Which feature shows who modified a table, and which shows who read it?</summary>

**Answer:** DESCRIBE HISTORY shows modifications; Unity Catalog audit logs show reads.

</details>

## Practice

1. Set 365-day retention on a test table and create a month-end deep clone.
2. Build an audit.history table and a daily export job.
3. Answer: what changed in the table after a given version?

## Summary

- Use history, time travel, CDF and audit logs together.
- Align retention with audit needs.
- Use deep clones and exported history for long-term evidence.
