---
id: c01-t044
title: "What is Conditional Logic?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [programming, conditions, control-flow]
objectives:
  - "Write if / elif / else logic."
  - "Understand truthiness and condition order."
  - "Map Python conditions to SQL CASE."
prerequisites: [c01-t043]
related: [c01-t045]
glossary:
  - term: "Conditional logic"
    definition: "Code that chooses which statements to run based on whether conditions are true or false."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Conditional Logic?**

## Technical Definition

**Conditional logic** lets a program choose different actions depending on whether a **Boolean condition** is `True` or `False`. Python uses `if`, `elif` and `else` (and `match` for pattern matching); SQL uses `CASE WHEN ... THEN ... ELSE ... END` and `WHERE` filters.

## Simple Explanation

It is decision making: "If the amount is above 10,000, mark it high value; otherwise if above 1,000, medium; else low." The program checks conditions in order and runs the first one that is true.

## Why It Matters

Data pipelines constantly make decisions: route bad records to a quarantine table, apply different tax rules per state, skip a load if the file is empty. In Azure Data Factory, the **If Condition** and **Switch** activities do the same at the pipeline level.

## How It Works Internally

1. The condition expression is evaluated and converted to a Boolean (**truthiness**).
2. If `True`, the `if` block runs and the rest of the chain is skipped.
3. Otherwise each `elif` is checked **in order**; the first true one runs.
4. If none is true, `else` runs (if present).
5. Falsy values in Python: `False`, `0`, `0.0`, `""`, `[]`, `{}`, `None`.

## Visual Explanation

![Conditions checked in order](images/courses/c01/conditional-flow.svg "Conditions checked in order")

## Practical Implementation

Try it yourself:

```python
def classify(amount):
    if amount is None:
        return "missing"
    elif amount >= 10000:
        return "high"
    elif amount >= 1000:
        return "medium"
    else:
        return "low"

for a in [25000, 4500, 300, None]:
    print(a, "->", classify(a))
print("Empty list is falsy:", not [])
```

## Expected Output

```output
25000 -> high
4500 -> medium
300 -> low
None -> missing
Empty list is falsy: True
```

## Comparisons

| Python | SQL |
|---|---|
| `if a >= 10000: "high"` | `CASE WHEN a >= 10000 THEN 'high'` |
| `elif a >= 1000: "medium"` | `WHEN a >= 1000 THEN 'medium'` |
| `else: "low"` | `ELSE 'low' END` |

## Common Mistakes

- Wrong order: checking `>= 1000` before `>= 10000` makes "high" unreachable.
- Forgetting the missing-value case — `None >= 1000` raises `TypeError`.
- `if x == True` instead of `if x`; and `if x:` when `0` is a valid value.

## Interview Questions

### Q: What is conditional logic?
> level: Basic | type: Definition | exp: Fresher

Code that decides which statements run based on Boolean conditions, using `if/elif/else` in Python or `CASE WHEN` in SQL.

### Q: Why does the order of elif conditions matter?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Only the first true branch runs. Broader conditions must come after narrower ones, otherwise later branches never execute.

### Q: How would you route invalid records in a pipeline?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Apply validation conditions per record (nulls, ranges, formats). Valid rows go to the target table; invalid rows go to a quarantine/error table with a reason column. In Spark use `when/otherwise` or two filtered DataFrames.

## Practice

1. Add a "negative" category for amounts below 0.
2. Write the same classification as a SQL CASE expression.

## Summary

- Conditions choose the path: **first true branch wins**.
- Handle `None` first.
- Python `if/elif/else` = SQL `CASE WHEN`.
