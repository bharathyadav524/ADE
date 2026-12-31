---
id: c01-t131
title: "What is Debugging?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [software-engineering, debugging]
objectives:
  - "Define debugging."
  - "Read a traceback."
  - "Use a systematic method and tools."
prerequisites: [c01-t130]
related: [c01-t132]
glossary:
  - term: "Debugging"
    definition: "The process of finding, understanding and fixing the cause of incorrect behaviour in software."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Debugging?**

## Technical Definition

**Debugging** is the systematic process of **finding, understanding and fixing the root cause** of a defect (bug) — a crash, wrong result or performance problem. It involves **reproducing** the issue, **reading error messages and stack traces**, **inspecting state** (print/logging, breakpoints in a debugger such as VS Code or `pdb`), **isolating** the smallest failing case, fixing the cause and **verifying** with a test.

## Simple Explanation

Debugging is detective work: collect evidence (error message, data), form a theory, test it, catch the real culprit — not just hide the symptom.

## Why It Matters

Pipeline failures at 3 AM are debugging tasks: read the ADF/Databricks error, find the bad record or changed schema, reproduce with a sample, fix and rerun. Interviewers ask how you approach a failing job — they want a method, not luck.

## How It Works Internally

1. **Reproduce** reliably with the same input.
2. **Read the traceback** bottom-up: exception type and message, then the line in *your* code.
3. **Inspect values** at that point (debugger breakpoints, logs).
4. **Isolate** — shrink data/code until only the failing part remains.
5. **Fix the root cause**, add a test so it never returns, and rerun.

## Visual Explanation

![A systematic debugging loop](images/courses/c01/debugging-loop.svg "A systematic debugging loop")

## Practical Implementation

Try it yourself:

```python
import traceback

def parse_amount(text):
    return float(text.replace(",", ""))

rows = ["1,200", "350", "N/A", "99.5"]
total = 0
for i, r in enumerate(rows):
    try:
        total += parse_amount(r)
    except ValueError:
        last = traceback.format_exc().strip().splitlines()[-1]
        print(f"Row {i} value {r!r} failed -> {last}")
print("Total of valid rows:", total)

def parse_amount_fixed(text):
    text = text.strip().replace(",", "")
    return None if text.upper() in {"", "N/A", "NULL"} else float(text)

assert parse_amount_fixed("N/A") is None and parse_amount_fixed("1,200") == 1200.0
print("Fix verified with a test")
```

## Expected Output

```output
Row 2 value 'N/A' failed -> ValueError: could not convert string to float: 'N/A'
Total of valid rows: 1649.5
Fix verified with a test
```

## Comparisons

| Bug type | Example | Typical clue |
|---|---|---|
| Syntax | Missing colon | Fails before running |
| Runtime | Division by zero, KeyError | Traceback |
| Logic | Wrong join → double totals | Wrong numbers, no error |
| Data | Unexpected "N/A" text | Fails on specific rows |

## Common Mistakes

- Changing random things until the error disappears.
- Catching all exceptions with `except: pass` — hides bugs.
- Fixing in production without reproducing locally or adding a test.

## Interview Questions

### Q: What is debugging?
> level: Basic | type: Definition | exp: Fresher

Systematically finding, understanding and fixing the root cause of incorrect software behaviour, then verifying the fix.

### Q: How do you read a Python traceback?
> level: Basic | type: Troubleshooting | exp: Fresher

Start at the bottom: the exception type and message. Then move up to find the last frame in your own code — file and line number — and inspect the values used there.

### Q: A Databricks job that ran fine for months fails today. How do you debug it?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Read the error and failing task/stage; check what changed (input data, schema, upstream, code release, cluster/runtime, permissions); reproduce on a sample of today's data; isolate bad records; fix root cause, add validation/test, rerun, and add alerting for the case.

## Practice

1. Set a breakpoint in VS Code and step through the loop.
2. Make `parse_amount_fixed` also handle "₹1,200".

## Summary

- Debugging = **reproduce → read → isolate → fix → verify**.
- Read tracebacks bottom-up.
- Add a test for every fixed bug.
