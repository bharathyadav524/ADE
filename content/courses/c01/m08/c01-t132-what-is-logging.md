---
id: c01-t132
title: "What is Logging?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [software-engineering, logging, observability]
objectives:
  - "Define logging and log levels."
  - "Configure Python logging."
  - "Log useful, safe information."
prerequisites: [c01-t131]
related: [c01-t133]
glossary:
  - term: "Logging"
    definition: "Recording timestamped messages about a program's execution for monitoring, troubleshooting and auditing."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Logging?**

## Technical Definition

**Logging** is recording **timestamped messages about what a program does** — events, decisions, metrics and errors — to a destination such as the console, files or a central system (Azure Monitor/Log Analytics, Application Insights, Splunk). Messages have **levels** (DEBUG, INFO, WARNING, ERROR, CRITICAL) and ideally **structured context** (run ID, table, row counts). Logs differ from `print`: they are configurable, filterable and persistent.

## Simple Explanation

Logging is the program's diary: "07:00 started, 07:02 loaded 12,000 rows, 07:03 WARNING 3 rows without city, 07:05 finished". When something breaks, you read the diary.

## Why It Matters

When a scheduled pipeline fails at night, logs are the only evidence. Good logs (row counts, durations, parameters, error details, run IDs) shorten incident resolution from hours to minutes and feed monitoring dashboards and alerts.

## How It Works Internally

1. Code calls `logger.info(...)`, `logger.error(...)`.
2. The logger checks its level and passes records to **handlers**.
3. Handlers format records (time, level, name, message) and write them to destinations.
4. Central platforms index logs for search, dashboards and alerts.
5. Retention policies control how long logs are kept.

## Visual Explanation

![Choosing log levels](images/courses/c01/logging-levels.svg "Choosing log levels")

## Practical Implementation

Try it yourself:

```python
import logging, io, json

stream = io.StringIO()
handler = logging.StreamHandler(stream)
handler.setFormatter(logging.Formatter("%(levelname)s | %(name)s | %(message)s"))
log = logging.getLogger("sales_load"); log.setLevel(logging.INFO); log.addHandler(handler)

run = {"run_id": "2026-12-31-01", "table": "sales"}
log.debug("row values ...")                                  # below INFO: not written
log.info("started %s", json.dumps(run))
rows, bad = 12040, 3
log.warning("%d rows had null city; sent to quarantine", bad)
try:
    1 / 0
except ZeroDivisionError:
    log.error("aggregation failed for table=%s", run["table"], exc_info=False)
log.info("finished rows=%d", rows - bad)
print(stream.getvalue().strip())
```

## Expected Output

```output
INFO | sales_load | started {"run_id": "2026-12-31-01", "table": "sales"}
WARNING | sales_load | 3 rows had null city; sent to quarantine
ERROR | sales_load | aggregation failed for table=sales
INFO | sales_load | finished rows=12037
```

The DEBUG message was filtered out because the level is INFO. In real code, add timestamps (`%(asctime)s`) and use `log.exception(...)` inside `except` to capture the traceback.

## Comparisons

| print() | logging |
|---|---|
| Always prints to console | Levels, filters, many destinations |
| No timestamp/level | Timestamp, level, logger name |
| Hard to turn off | Configurable without code changes |
| Fine for quick scripts | Required for production |

## Common Mistakes

- Logging secrets, tokens or personal data.
- Logging every row at INFO — huge cost and noise.
- Errors logged without context (which table, which run, which file).

## Interview Questions

### Q: What is logging?
> level: Basic | type: Definition | exp: Fresher

Recording timestamped messages about a program's execution, with levels like INFO and ERROR, to support monitoring, troubleshooting and auditing.

### Q: What are log levels and when do you use each?
> level: Basic | type: Conceptual | exp: Fresher

DEBUG for detailed diagnostics, INFO for normal milestones, WARNING for unexpected but handled situations, ERROR for failed operations, CRITICAL for system-level failures.

### Q: What would you log in a production data pipeline?
> level: Intermediate | type: Production engineering | exp: 1–2 years

Run ID and parameters, start/end times and durations, source and target names, row counts read/written/rejected, watermarks, retries, warnings for data issues and full error details with stack traces — without secrets or PII — sent to a central store like Log Analytics.

## Practice

1. Add `%(asctime)s` to the format.
2. Send logs to a file with `logging.FileHandler`.

## Summary

- Logging = **the program's diary** with levels.
- Log context, counts, durations, errors.
- Never log secrets; centralize logs.
