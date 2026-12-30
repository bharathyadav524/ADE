---
id: c23-t041
title: "Implement SCD2 with Delta MERGE"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, implement-scd2-with-delta-merge]
objectives:
  - "Answer 'Implement SCD2 with Delta MERGE' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t040]
related: [c23-t013, c23-t033, c23-t030]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Implement SCD2 with Delta MERGE**

## Short Interview Definition

SCD Type 2 keeps full history of dimension changes by closing the current row (setting `end_date` and `is_current = false`) and inserting a new current row. In Delta, this is done with a MERGE that uses a 'staged updates' trick so one statement both expires and inserts.

## Technical Definition

Target columns: business key, tracked attributes, `effective_from`, `effective_to` (NULL or '9999-12-31' for current), `is_current`, and optionally a surrogate key and hash of tracked columns. Pattern: build a staged source = (changed rows with `merge_key = NULL`, so they are inserted as new versions) UNION (all incoming rows with `merge_key = business key`, so they match and expire the current row). Then `MERGE ON t.customer_id = s.merge_key AND t.is_current = true`: WHEN MATCHED AND attributes changed → UPDATE set `is_current = false`, `effective_to = s.effective_from`; WHEN NOT MATCHED → INSERT new current row. Databricks declarative pipelines also offer `APPLY CHANGES ... STORED AS SCD TYPE 2`.

## Detailed Explanation

Why the staged trick? A single MERGE can only do one action per matched target row. For a changed customer, we need two things: **expire the old row** (update) and **insert the new version** (insert). By sending the changed record twice, once with a NULL merge key (never matches → insert) and once with the real key (matches → expire), one atomic MERGE does both.

Other details:
- Compare a **hash** of tracked columns to detect real changes and avoid creating versions for no-op updates.
- Process changes in order of change time; for multiple changes of the same key in one batch, apply them sequentially or keep the latest.
- Readers use `is_current = true` for the current view or date ranges for point-in-time joins.

**Practical situation:** `gold.dim_customer` tracks city and segment. When Asha moves from Chennai to Hyderabad on 2026-12-07, her Chennai row is closed with `effective_to = 2026-12-07` and a new Hyderabad row becomes current.

## Simple Explanation

It is like your address history in a bank: when you move, the old address is not erased. It is marked 'valid until 7 December', and the new address is added as 'valid from 7 December'.

## Why It Matters

SCD2 with MERGE is one of the most frequently asked hands-on Delta interview questions.

## How It Works Internally

1. Identify incoming rows whose tracked attributes differ from the current target row (hash compare).
2. Build staged source: changed rows with merge_key NULL + all incoming rows with merge_key = business key.
3. MERGE ON business key = merge_key AND is_current.
4. Matched and changed → close old row (is_current false, effective_to = change date).
5. Not matched → insert new current row (covers both brand-new keys and new versions).
6. Validate: exactly one current row per business key.

## Visual Explanation

This diagram shows how **Implement SCD2 with Delta MERGE** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["updates (source)"] --> M{"MERGE ON t.id = s.id"}
  TGT[("target Delta table")] --> M
  M -->|"matched"| U["UPDATE SET *"]
  M -->|"not matched"| I["INSERT *"]
  M -->|"matched AND s.deleted"| D["DELETE"]
```

## Comparison Table

| customer_id | city | effective_from | effective_to | is_current |
| --- | --- | --- | --- | --- |
| 101 | Chennai | 2025-01-10 | 2026-12-07 | false |
| 101 | Hyderabad | 2026-12-07 | NULL | true |
| 102 | Pune | 2025-03-02 | NULL | true |

## Real-World Example

A telecom company's revenue-by-region report must use the customer's region at billing time. With SCD2, the fact table joins to `dim_customer` where `bill_date` falls between `effective_from` and `effective_to`, giving historically correct regional revenue.

## Python Syntax and Verified Output

```python
dim = [{"id": 101, "city": "Chennai", "from": "2025-01-10", "to": None, "cur": True},
       {"id": 102, "city": "Pune",    "from": "2025-03-02", "to": None, "cur": True}]
incoming = [{"id": 101, "city": "Hyderabad", "eff": "2026-12-07"},
            {"id": 102, "city": "Pune",      "eff": "2026-12-07"},   # no change
            {"id": 103, "city": "Delhi",     "eff": "2026-12-07"}]   # new key
current = {r["id"]: r for r in dim if r["cur"]}
changed = [s for s in incoming if s["id"] in current and current[s["id"]]["city"] != s["city"]]
new_keys = [s for s in incoming if s["id"] not in current]
staged = [dict(s, merge_key=None) for s in changed] + [dict(s, merge_key=s["id"]) for s in incoming]
for s in staged:                                     # one MERGE pass
    t = current.get(s["merge_key"]) if s["merge_key"] is not None else None
    if t and t["city"] != s["city"]:
        t["to"], t["cur"] = s["eff"], False         # WHEN MATCHED AND changed -> close
    elif s["merge_key"] is None or s["id"] not in current:
        dim.append({"id": s["id"], "city": s["city"], "from": s["eff"], "to": None, "cur": True})
for r in sorted(dim, key=lambda r: (r["id"], r["from"])):
    print(r)
cur_counts = {}
for r in dim:
    if r["cur"]: cur_counts[r["id"]] = cur_counts.get(r["id"], 0) + 1
print("one current row per key:", all(v == 1 for v in cur_counts.values()))
```

```text
{'id': 101, 'city': 'Chennai', 'from': '2025-01-10', 'to': '2026-12-07', 'cur': False}
{'id': 101, 'city': 'Hyderabad', 'from': '2026-12-07', 'to': None, 'cur': True}
{'id': 102, 'city': 'Pune', 'from': '2025-03-02', 'to': None, 'cur': True}
{'id': 103, 'city': 'Delhi', 'from': '2026-12-07', 'to': None, 'cur': True}
one current row per key: True
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
MERGE INTO prod.gold_sales.dim_customer AS t
USING (
  -- 1) new versions of changed customers: NULL key forces INSERT
  SELECT NULL AS merge_key, s.*
  FROM prod.silver_sales.customer_updates s
  JOIN prod.gold_sales.dim_customer t
    ON s.customer_id = t.customer_id AND t.is_current = true
  WHERE t.attr_hash <> s.attr_hash
  UNION ALL
  -- 2) all incoming rows by key: match to close current row (or insert brand-new keys)
  SELECT s.customer_id AS merge_key, s.* FROM prod.silver_sales.customer_updates s
) AS s
ON t.customer_id = s.merge_key AND t.is_current = true
WHEN MATCHED AND t.attr_hash <> s.attr_hash THEN
  UPDATE SET t.is_current = false, t.effective_to = s.effective_from
WHEN NOT MATCHED THEN
  INSERT (customer_id, city, segment, attr_hash, effective_from, effective_to, is_current)
  VALUES (s.customer_id, s.city, s.segment, s.attr_hash, s.effective_from, NULL, true);
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Inserting new versions for rows that did not really change (no hash comparison).
- Forgetting `is_current = true` in the ON clause, matching historical rows.
- Processing several changes for one key in a single batch without ordering, creating overlapping date ranges.

## Troubleshooting

Validate after each run: `SELECT customer_id FROM dim_customer WHERE is_current GROUP BY customer_id HAVING count(*) > 1` must return nothing, and date ranges must not overlap. If duplicates appear, check the hash logic and multiple changes per key in the batch; fix with RESTORE and rerun.

## Interview Questions

### Q: What is SCD Type 2?
> level: Basic | type: Definition

A dimension history method that keeps old versions by closing the current row and inserting a new row with validity dates and a current flag.

### Q: How do you implement SCD2 in one Delta MERGE?
> level: Intermediate | type: Scenario-based

Stage changed rows twice: once with a NULL merge key (inserted as new version) and once with the real key (matches and closes the current row).

### Q: How do you avoid creating versions for unchanged rows?
> level: Intermediate | type: Scenario-based

Compare a hash of tracked attributes and update only when it differs.

### Q: How do facts join to an SCD2 dimension?
> level: Advanced | type: Scenario-based

On business key and fact date between effective_from and effective_to (or via surrogate key assigned at load time).

### Q: How do you handle two changes for the same key in one batch?
> level: Advanced | type: Scenario-based

Order by change time and apply sequentially (loop or windowing to build chained versions), or keep only the latest if intermediate history is not needed.

## Check Your Understanding

<details>
<summary>Why does the changed record appear twice in the staged source?</summary>

**Answer:** One copy (NULL key) inserts the new version; the other (real key) matches and closes the old current row, all in one MERGE.

</details>

## Practice

1. Implement SCD2 MERGE on a test dim_customer table.
2. Write validation queries for one current row and no overlaps.
3. Join a fact table to the dimension using effective dates.

## Summary

- SCD2 = close old row + insert new current row.
- Staged-source trick does both in one atomic MERGE.
- Use hashes, is_current in ON, and validation queries.
