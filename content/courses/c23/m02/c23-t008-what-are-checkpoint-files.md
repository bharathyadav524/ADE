---
id: c23-t008
title: "What are checkpoint files?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, what-are-checkpoint-files]
objectives:
  - "Answer 'What are checkpoint files?' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t007]
related: [c23-t006, c23-t007, c23-t021]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**What are checkpoint files?**

## Short Interview Definition

Checkpoint files are Parquet snapshots of a Delta table's full state written to `_delta_log` at intervals, so readers do not have to replay every JSON commit from version 0.

## Technical Definition

By default, open-source Delta writes a checkpoint every 10 commits (`delta.checkpointInterval`). A checkpoint (for example `00000000000000000010.checkpoint.parquet`, or multi-part / V2 checkpoints for large tables) contains the aggregated active `add` actions, `metaData`, `protocol` and `txn` state at that version. `_last_checkpoint` points to the latest checkpoint. Log files older than `delta.logRetentionDuration` (default 30 days) are cleaned up after newer checkpoints exist.

## Detailed Explanation

Without checkpoints, a table with 50,000 commits would force every reader to open 50,000 small JSON files. With checkpoints, the reader:

1. reads `_last_checkpoint` to find, for example, version 49,990;
2. loads that one Parquet checkpoint (full state);
3. applies JSON commits 49,991 to 50,000.

Checkpoints also make log cleanup possible: once a checkpoint exists, older JSON commits can be deleted after the log retention period. This is why **time travel is limited** by both data retention (VACUUM) and log retention.

**Practical situation:** A streaming table commits every 30 seconds, which is 2,880 commits per day. Checkpoints keep snapshot loading fast even after months of streaming.

## Simple Explanation

In your bank passbook, the bank prints a 'balance carried forward' line at the end of every page. To know your balance, you start from the last carried-forward line, not from the first deposit years ago. A checkpoint is that carried-forward line.

## Why It Matters

Checkpoints explain Delta read performance on busy tables, log retention and why very old versions eventually disappear.

## How It Works Internally

1. Every N commits (default 10), the writer creates a Parquet checkpoint of the full state.
2. `_last_checkpoint` is updated to point to it.
3. Readers load the latest checkpoint plus only the later JSON commits.
4. Older JSON commits beyond `logRetentionDuration` (default 30 days) are cleaned up automatically during checkpointing.

## Visual Explanation

This diagram shows how **What are checkpoint files?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["Kafka / Event Hubs / files"] --> RS["readStream"] --> TR["transform"] --> WS["writeStream"]
  WS --> SINK[("Delta table")]
  WS --> CP[("checkpoint<br/>offsets + state")]
  T["trigger: every 1 min / availableNow"] -.-> WS
```

## Comparison Table

| Property | Default | Purpose |
| --- | --- | --- |
| delta.checkpointInterval | 10 commits | How often checkpoints are written |
| delta.logRetentionDuration | interval 30 days | How long log history is kept |
| delta.deletedFileRetentionDuration | interval 7 days | How long removed data files are kept for VACUUM |

## Real-World Example

A table's queries became slow because checkpointing had been disabled by a custom writer. After fixing the writer, a checkpoint was created and snapshot loading went from minutes to seconds.

## Python Syntax and Verified Output

```python
# How many log files must a reader open?
def files_to_read(current_version, interval=10, checkpoints=True):
    if not checkpoints:
        return current_version + 1                       # every JSON commit
    last_cp = (current_version // interval) * interval
    return 1 + (current_version - last_cp)               # checkpoint + tail
for v in [9, 23, 50_007]:
    print(v, "without:", files_to_read(v, checkpoints=False),
          "with:", files_to_read(v))
```

```text
9 without: 10 with: 10
23 without: 24 with: 4
50007 without: 50008 with: 8
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Common Mistakes

- Thinking checkpoints are the same as streaming checkpoints. Streaming checkpoints track query progress; Delta checkpoints summarize table state.
- Setting very long log retention on a high-commit table without need, which grows the log.
- Expecting time travel beyond 30 days without increasing log retention.

## Troubleshooting

If time travel to an old version fails with a 'version cannot be recovered' or log-not-found error, the JSON commits were removed by log retention or the data files by VACUUM. Increase `delta.logRetentionDuration` and `delta.deletedFileRetentionDuration` before you need long history.

## Interview Questions

### Q: What is a Delta checkpoint file?
> level: Basic | type: Definition

A Parquet file in `_delta_log` that stores the full table state at a version, so readers need not replay all JSON commits.

### Q: How often are checkpoints created?
> level: Intermediate | type: Definition

By default every 10 commits in open-source Delta, controlled by `delta.checkpointInterval`.

### Q: What is _last_checkpoint?
> level: Intermediate | type: Definition

A small file pointing to the latest checkpoint version so readers can find it quickly.

### Q: How do checkpoints affect time travel?
> level: Advanced | type: Definition

Checkpoints allow old JSON commits to be cleaned after logRetentionDuration. Once those are gone, versions before the oldest available checkpoint cannot be reconstructed.

## Check Your Understanding

<details>
<summary>A reader needs version 47 and the checkpoint interval is 10. Which log files does it read?</summary>

**Answer:** The checkpoint at version 40, then JSON commits 41 to 47.

</details>

## Practice

1. Make 12 small appends to a test table and find the checkpoint file.
2. Calculate log files read at version 125 with and without checkpoints.
3. Explain the difference between a Delta checkpoint and a Structured Streaming checkpoint.

## Summary

- Checkpoints are Parquet snapshots of table state, every 10 commits by default.
- Readers load the latest checkpoint plus later JSON commits.
- Log retention (30 days) plus checkpoints limit how far back time travel works.
