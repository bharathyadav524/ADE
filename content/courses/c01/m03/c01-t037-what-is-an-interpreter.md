---
id: c01-t037
title: "What is an Interpreter?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [programming, interpreter, python]
objectives:
  - "Define an interpreter."
  - "Explain how CPython runs a .py file."
  - "Describe the trade-offs of interpretation."
prerequisites: [c01-t036]
related: [c01-t038]
glossary:
  - term: "Interpreter"
    definition: "A program that executes source code (or bytecode) statement by statement at run time, without producing a separate executable."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is an Interpreter?**

## Technical Definition

An **interpreter** is a program that **executes code directly at run time**, statement by statement, instead of producing a standalone executable first. CPython, the standard Python interpreter, first compiles a `.py` file to **bytecode** and then its **Python Virtual Machine (PVM)** interprets that bytecode instruction by instruction.

## Simple Explanation

An interpreter is like a live translator at a meeting: they translate each sentence as it is spoken. You can start immediately, but translation happens every time someone speaks.

## Why It Matters

Python, the main data engineering language, is interpreted. That gives quick experimentation in notebooks (Databricks, Jupyter) but means pure-Python loops are slow; heavy work should be pushed to Spark, SQL or vectorized libraries.

## How It Works Internally

1. You run `python etl.py`.
2. CPython reads the source and compiles it to bytecode (cached as `.pyc` in `__pycache__` for imported modules).
3. The PVM loop takes each bytecode instruction and executes it.
4. If a line fails (e.g. `ZeroDivisionError`), execution stops there — lines before it already ran.
5. The interactive prompt and notebooks run one statement or cell at a time.

## Visual Explanation

![An interpreter runs code as it goes](images/courses/c01/compiler-vs-interpreter.svg "An interpreter runs code as it goes")

## Practical Implementation

Lines before an error run; the error appears only when its line is reached:

```python
print("Step 1: read file")
print("Step 2: transform")
try:
    result = 10 / 0
    print("Step 3: never printed")
except ZeroDivisionError as e:
    print("Run-time error:", e)
print("Result of 5 + 7 =", 5 + 7)
```

## Expected Output

```output
Step 1: read file
Step 2: transform
Run-time error: division by zero
Result of 5 + 7 = 12
```

## Comparisons

| Interpreter | Compiler |
|---|---|
| Executes while translating | Translates fully first |
| Starts quickly; easy to experiment | Build step before running |
| Errors appear when the line runs | Many errors caught before running |
| Usually slower per operation | Usually faster |
| Python, JavaScript, Bash | C, C++, Go, Rust |

## Common Mistakes

- Thinking Python has no compilation at all — it compiles to bytecode first.
- Writing row-by-row Python loops over millions of records.
- Assuming a script is correct because the first part ran — a later line can still fail.

## Interview Questions

### Q: What is an interpreter?
> level: Basic | type: Definition | exp: Fresher

A program that executes code at run time, statement by statement, without first producing a standalone executable. Python and JavaScript are typically interpreted.

### Q: Is Python compiled or interpreted?
> level: Intermediate | type: Internal working | exp: 1–2 years

Both, in a sense. CPython compiles source to bytecode, then the Python Virtual Machine interprets the bytecode. There is no separate machine-code executable, so Python is called an interpreted language.

### Q: Why are Python loops slow, and how do data engineers avoid them?
> level: Intermediate | type: Production engineering | exp: 1–2 years

Each loop iteration runs many bytecode instructions with dynamic type checks. Avoid by using vectorized pandas/NumPy, Spark DataFrame functions or SQL, which run in optimized compiled code over whole columns.

## Practice

1. Run `python -c "import this"` to see the interpreter executing one line.
2. Import one of your own modules and look for the `.pyc` in `__pycache__`.

## Summary

- An interpreter **runs code as it goes**.
- CPython: source → bytecode → PVM.
- Fast to start, slower per operation — push heavy work to optimized engines.
