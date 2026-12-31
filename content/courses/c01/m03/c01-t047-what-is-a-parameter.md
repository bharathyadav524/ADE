---
id: c01-t047
title: "What is a Parameter?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [programming, functions, parameters]
objectives:
  - "Define parameters and their kinds."
  - "Use default, keyword-only, *args and **kwargs."
  - "Design clear function signatures."
prerequisites: [c01-t046]
related: [c01-t048]
glossary:
  - term: "Parameter"
    definition: "A variable named in a function definition that receives a value when the function is called."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Parameter?**

## Technical Definition

A **parameter** is a variable listed in a **function definition** that acts as a placeholder for the value the caller will supply. Python supports positional parameters, parameters with **default values**, keyword-only parameters (after `*`), and variable-length parameters `*args` (extra positional values as a tuple) and `**kwargs` (extra named values as a dict).

## Simple Explanation

Parameters are the empty slots on a form: "Name: ____, Amount: ____". The function is designed around these slots before anyone fills them in.

## Why It Matters

Reusable pipelines are parameterized: one ingestion function takes `source_table`, `target_path` and `load_date` instead of copying code per table. ADF pipelines and Databricks notebooks have **parameters** for exactly this reason.

## How It Works Internally

1. The signature defines parameter names, order and defaults.
2. At call time Python matches arguments to parameters: positional first, then keywords, then defaults fill gaps.
3. Missing required parameters → `TypeError`.
4. Default values are evaluated **once**, at definition time.

## Visual Explanation

![Parameters live in the definition](images/courses/c01/function-anatomy.svg "Parameters live in the definition")

## Practical Implementation

Try it yourself:

```python
def load_table(source, target, *, mode="append", **options):
    print(f"{source} -> {target} | mode={mode} | options={options}")

load_table("sales_raw", "sales_clean")
load_table("sales_raw", "sales_clean", mode="overwrite", header=True)

def total(*amounts):
    return sum(amounts)
print("Total:", total(100, 250, 50))

import inspect
print(inspect.signature(load_table))
```

## Expected Output

```output
sales_raw -> sales_clean | mode=append | options={}
sales_raw -> sales_clean | mode=overwrite | options={'header': True}
Total: 400
(source, target, *, mode='append', **options)
```

## Comparisons

| Kind | Syntax | Example call |
|---|---|---|
| Positional | `def f(a, b)` | `f(1, 2)` |
| Default | `def f(a, b=2)` | `f(1)` |
| Keyword-only | `def f(a, *, mode)` | `f(1, mode="x")` |
| Var positional | `def f(*args)` | `f(1, 2, 3)` |
| Var keyword | `def f(**kwargs)` | `f(x=1, y=2)` |

## Common Mistakes

- Required parameters placed after defaults → `SyntaxError`.
- Too many positional parameters; use keyword-only for clarity (`mode="overwrite"`).
- Mutable default values (`=[]`, `={}`).

## Interview Questions

### Q: What is a parameter?
> level: Basic | type: Definition | exp: Fresher

A variable in a function definition that receives a value when the function is called. In `def add(a, b)`, `a` and `b` are parameters.

### Q: What are *args and **kwargs?
> level: Intermediate | type: Conceptual | exp: 1–2 years

`*args` collects extra positional arguments into a tuple; `**kwargs` collects extra keyword arguments into a dict. They let a function accept a flexible number of inputs, e.g. passing options through to a reader.

### Q: Why parameterize data pipelines?
> level: Intermediate | type: Production engineering | exp: 1–2 years

One generic, tested pipeline can load many tables/dates by changing parameters instead of copying code. This reduces duplication and errors and supports metadata-driven designs in ADF and Databricks.

## Practice

1. Add a keyword-only `dry_run=False` parameter to `load_table`.
2. Write `describe(**info)` that prints each key/value pair.

## Summary

- Parameters are **placeholders in the definition**.
- Defaults, keyword-only, `*args`, `**kwargs` give flexibility.
- Parameterize to reuse code.
