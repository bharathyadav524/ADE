---
id: c01-t045
title: "What is a Loop?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [programming, loops, control-flow]
objectives:
  - "Use for and while loops."
  - "Control loops with break and continue."
  - "Know when not to loop in data work."
prerequisites: [c01-t044]
related: [c01-t046]
glossary:
  - term: "Loop"
    definition: "A control structure that repeats a block of code for each item or while a condition is true."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Loop?**

## Technical Definition

A **loop** repeats a block of statements. A **for loop** iterates over the items of an iterable (list, file lines, range). A **while loop** repeats while a condition is `True`. `break` exits the loop early and `continue` skips to the next iteration.

## Simple Explanation

A loop is "do this for every order" or "keep trying until it works". Without loops you would copy the same code a thousand times.

## Why It Matters

Loops process files in a folder, retry failed API calls and page through API results. In ADF the **ForEach** and **Until** activities are loops. But for large datasets, row-by-row loops are slow — use SQL or Spark operations on whole columns instead.

## How It Works Internally

1. `for x in items:` asks the iterable for an **iterator**.
2. Each pass calls `next()` and binds the item to `x`, then runs the body.
3. When the iterator is exhausted, the loop ends.
4. `while cond:` re-checks the condition before every pass; if it never becomes False the loop is **infinite**.

## Visual Explanation

![The cycle of a for loop](images/courses/c01/loop-flow.svg "The cycle of a for loop")

## Practical Implementation

Try it yourself:

```python
files = ["sales_01.csv", "readme.txt", "sales_02.csv", "STOP", "sales_03.csv"]
for name in files:
    if name == "STOP":
        break
    if not name.endswith(".csv"):
        continue
    print("Loading", name)

attempt = 0
while attempt < 3:
    attempt += 1
    print("API attempt", attempt)
    if attempt == 2:
        print("Success")
        break
```

## Expected Output

```output
Loading sales_01.csv
Loading sales_02.csv
API attempt 1
API attempt 2
Success
```

## Comparisons

| for loop | while loop |
|---|---|
| Known collection or count | Unknown number of repetitions |
| Ends automatically | You must make the condition become False |
| Process each file | Retry until success / paging until no next page |

## Common Mistakes

- Infinite `while` loops (forgetting to update the counter).
- Changing a list while looping over it.
- Looping row by row over a DataFrame (`iterrows`) for big data — use vectorized operations.

## Interview Questions

### Q: What is a loop?
> level: Basic | type: Definition | exp: Fresher

A structure that repeats code: `for` iterates over items, `while` repeats while a condition is true.

### Q: What is the difference between break and continue?
> level: Basic | type: Comparison | exp: Fresher

`break` exits the loop completely. `continue` skips the rest of the current iteration and moves to the next item.

### Q: How would you implement retries for a failing API call?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Use a while/for loop with a maximum attempt count, call the API in try/except, break on success, and wait between attempts with exponential backoff (1s, 2s, 4s). After the last attempt, raise the error so the pipeline fails visibly.

## Practice

1. Print only even numbers from 1 to 20 using `continue`.
2. Simulate paging: loop until a page returns an empty list.

## Summary

- **for** = each item; **while** = until a condition changes.
- `break` exits, `continue` skips.
- Avoid row loops on big data — use set-based operations.
