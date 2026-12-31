---
id: c01-t160
title: "What is Stream Processing?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data-engineering, stream-processing]
objectives:
  - "Define stream processing."
  - "Explain windows, event time and delivery guarantees."
  - "Simulate a tumbling window."
prerequisites: [c01-t159]
related: [c01-t161]
glossary:
  - term: "Stream processing"
    definition: "Continuously processing unbounded data as events arrive, with low latency."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Stream Processing?**

## Technical Definition

**Stream processing** is the **continuous processing of unbounded data** — events such as clicks, payments, sensor readings — **as they arrive**, with latency from milliseconds to seconds. Events flow through a **broker** (Kafka, Azure Event Hubs) to a processor (Spark Structured Streaming, Azure Stream Analytics, Flink). Key concepts: **event time vs processing time**, **windows** (tumbling, sliding, session), **watermarks** for late data, **state**, **checkpoints** and **delivery guarantees** (at-most-once, at-least-once, exactly-once).

## Simple Explanation

Batch is reading yesterday's newspaper; streaming is watching live cricket scores update ball by ball.

## Why It Matters

Fraud detection, live dashboards, IoT monitoring and real-time recommendations need streaming. Data engineers build Event Hubs + Databricks/Stream Analytics pipelines and must handle late and duplicate events.

## How It Works Internally

1. Producers publish events to a topic/event hub partitioned by key.
2. The stream processor reads continuously, tracking offsets in **checkpoints**.
3. Events are grouped into **windows** by event time.
4. **Watermarks** decide how long to wait for late events.
5. Results are written to sinks (Delta tables, dashboards) incrementally.

## Visual Explanation

![Stream processes events continuously](images/courses/c01/batch-vs-stream.svg "Stream processes events continuously")

## Practical Implementation

Try it yourself:

```python
from collections import defaultdict

events = [("10:00:05", "upi", 200), ("10:00:40", "card", 900), ("10:01:10", "upi", 150),
          ("10:01:55", "upi", 300), ("10:00:50", "card", 100),     # late event for 10:00 window
          ("10:02:20", "card", 50)]

windows = defaultdict(int)
for ts, method, amount in events:                 # arrive one by one
    window_start = ts[:5]                         # 1-minute tumbling window by EVENT time
    windows[(window_start, method)] += amount

for (w, m), total in sorted(windows.items()):
    print(f"window {w}-{w[:3]}{int(w[3:]) + 1:02d}  {m:5} total={total}")
```

## Expected Output

```output
window 10:00-10:01  card  total=1000
window 10:00-10:01  upi   total=200
window 10:01-10:02  upi   total=450
window 10:02-10:03  card  total=50
```

The late event (10:00:50) still landed in the 10:00 window because grouping used event time, not arrival time. Real engines use a watermark to decide how late is too late.

## Comparisons

| Window | Description |
|---|---|
| Tumbling | Fixed, non-overlapping (every 1 min) |
| Sliding/hopping | Fixed size, overlapping (5 min every 1 min) |
| Session | Grouped by activity with an inactivity gap |

## Common Mistakes

- Using processing time when business needs event time.
- No checkpointing → data loss or duplicates after restart.
- Assuming exactly-once end to end without idempotent sinks.

## Interview Questions

### Q: What is stream processing?
> level: Basic | type: Definition | exp: Fresher

Continuously processing unbounded event data as it arrives with low latency, using brokers like Kafka/Event Hubs and engines like Spark Structured Streaming.

### Q: What is the difference between event time and processing time?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Event time is when the event actually happened (in the data). Processing time is when the system processes it. Network delays make them differ, so correct aggregations use event time with watermarks.

### Q: What are at-least-once and exactly-once delivery?
> level: Advanced | type: Internal working | exp: 3–4 years

At-least-once may deliver duplicates after failures but never loses events; exactly-once ensures each event affects results once, achieved with checkpoints/offsets plus idempotent or transactional sinks (e.g., Delta Lake with Structured Streaming).

## Practice

1. Change to 2-minute windows.
2. Add a rule that ignores events more than 60 seconds late.

## Summary

- Streaming = **unbounded events, continuous, low latency**.
- Windows, event time, watermarks, checkpoints.
- Kafka/Event Hubs + Structured Streaming.
