---
id: c23-t018
title: "Version and timestamp queries"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, version-and-timestamp-queries]
objectives:
  - "Answer 'Version and timestamp queries' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t017]
related: [c23-t017, c23-t019, c23-t042]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Version and timestamp queries**

## Short Interview Definition

Version queries read an exact commit number (`VERSION AS OF 5`); timestamp queries read the latest version committed at or before a given time (`TIMESTAMP AS OF '2026-12-07 10:00'`).

## Technical Definition

SQL: `SELECT * FROM t VERSION AS OF n`, `SELECT * FROM t TIMESTAMP AS OF ts`, also `t@v5` syntax on Databricks. DataFrame API: `spark.read.option('versionAsOf', 5).table(...)` or `option('timestampAsOf', '2026-12-07')`. Timestamp resolution uses commit timestamps from the log. A timestamp before the first available version or after the latest commit raises an error (configurable on Databricks).

## Detailed Explanation

**Version** is exact and best for reproducibility: version 5 always means the same data.

**Timestamp** is convenient for humans ('as of yesterday 6 PM') but depends on commit times. If no commit happened exactly at that time, Delta picks the **latest version committed before** that timestamp.

A powerful pattern is comparing two versions with `EXCEPT` to find what changed.

**Practical situation:** To investigate a revenue jump, an analyst runs `SELECT * FROM gold.revenue VERSION AS OF 120 EXCEPT SELECT * FROM gold.revenue VERSION AS OF 119` to see exactly which rows changed.

## Simple Explanation

A version is like a bill number: bill no. 120 is always the same bill. A timestamp is like saying 'the last bill before 6 PM'; you get whichever bill was printed just before that time.

## Why It Matters

Knowing the difference avoids wrong audit answers and helps you debug changes precisely.

## How It Works Internally

1. For VERSION AS OF n: load snapshot n directly.
2. For TIMESTAMP AS OF t: find commits with timestamp ≤ t and pick the highest version.
3. Read the files of that snapshot.
4. For diffs: run the same query on two versions and compare with EXCEPT.

## Visual Explanation

Concept map for **Version and timestamp queries**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Delta Lake & Lakehouse Architecture<br/>module: Time Travel & History"] --> T(["Version and timestamp<br/>queries"])
  T --> D["What it is<br/>SQL: SELECT * FROM t VERSION AS OF<br/>n, SELECT * FROM t TIMESTAMP AS OF<br/>ts, also t@v5 syntax on<br/>Databricks."]
  T --> W["Why it matters<br/>Knowing the difference avoids<br/>wrong audit answers and helps you<br/>debug changes precisely."]
  D --> E["Real example<br/>A compliance team stores the Delta<br/>version number with every monthly<br/>regulatory report, so they can<br/>prove ..."]
  D --> M["Watch out<br/>Assuming the timestamp means the<br/>business date of the data."]
```

## Comparison Table

|  | Version query | Timestamp query |
| --- | --- | --- |
| Input | Commit number | Date-time |
| Exact? | Yes | Picks latest commit before time |
| Best for | ML reproducibility, debugging | Human questions, audits by date |

## Real-World Example

A compliance team stores the Delta version number with every monthly regulatory report, so they can prove exactly which data produced each submission.

## Python Syntax and Verified Output

```python
from datetime import datetime
commits = [(118, "2026-12-07 09:05"), (119, "2026-12-07 09:55"), (120, "2026-12-07 10:20")]
def version_at(ts):
    t = datetime.fromisoformat(ts)
    ok = [v for v, c in commits if datetime.fromisoformat(c) <= t]
    if not ok:
        raise ValueError("timestamp is before the earliest version")
    return max(ok)
print("as of 10:00 ->", version_at("2026-12-07 10:00"))
print("as of 10:30 ->", version_at("2026-12-07 10:30"))
```

```text
as of 10:00 -> 119
as of 10:30 -> 120
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
SELECT * FROM main.gold.revenue VERSION AS OF 120
EXCEPT
SELECT * FROM main.gold.revenue VERSION AS OF 119;

-- PySpark
-- spark.read.option("timestampAsOf", "2026-12-07 10:00:00").table("main.gold.revenue")
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Assuming the timestamp means the business date of the data.
- Logging only a date for ML training instead of the exact version.
- Forgetting time zones when comparing timestamps across teams.

## Troubleshooting

If a timestamp query returns 'The provided timestamp is after the latest version', use a timestamp at or before the last commit (check `DESCRIBE HISTORY`). If it is before the earliest available version, history was cleaned up.

## Interview Questions

### Q: Difference between VERSION AS OF and TIMESTAMP AS OF?
> level: Basic | type: Comparison

VERSION AS OF reads an exact commit; TIMESTAMP AS OF reads the latest commit at or before the given time.

### Q: How do you find rows changed between two versions?
> level: Intermediate | type: Scenario-based

Use EXCEPT between the two version queries (both directions), or use Change Data Feed if enabled.

### Q: How would you make ML training reproducible on Delta?
> level: Advanced | type: Scenario-based

Record the exact table version used (for example in MLflow) and keep retention long enough to read it again.

### Q: What if no commit happened exactly at the requested timestamp?
> level: Intermediate | type: Definition

Delta uses the latest version committed before that time.

## Check Your Understanding

<details>
<summary>Commits at 09:55 (v119) and 10:20 (v120). Which version does TIMESTAMP AS OF '10:00' return?</summary>

**Answer:** Version 119.

</details>

## Practice

1. List versions and timestamps with DESCRIBE HISTORY.
2. Find changed rows between two versions with EXCEPT.
3. Record a version number in a notebook for a training run.

## Summary

- VERSION AS OF = exact commit.
- TIMESTAMP AS OF = latest commit before that time.
- Use versions for reproducibility, timestamps for human questions.
