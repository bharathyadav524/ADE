---
id: c01-t043
title: "What is a Statement?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [programming, statements, python]
objectives:
  - "Define a statement."
  - "Identify simple and compound statements."
  - "Understand how statements control execution order."
prerequisites: [c01-t042]
related: [c01-t044]
glossary:
  - term: "Statement"
    definition: "A complete instruction that the interpreter or compiler executes, such as an assignment, import, if or loop."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Statement?**

## Technical Definition

A **statement** is a complete instruction that performs an action. **Simple statements** fit on one line (`x = 5`, `import os`, `return total`, `pass`). **Compound statements** contain other statements in a block (`if`, `for`, `while`, `def`, `class`, `try`, `with`). A program is a sequence of statements executed in order unless control flow changes that order.

## Simple Explanation

If expressions are questions, statements are commands: "store this", "repeat this", "if this then do that".

## Why It Matters

Reading code means following statements in order. Debugging means finding which statement produced the wrong state. In SQL, `SELECT`, `INSERT`, `UPDATE`, `CREATE TABLE` are statements too, and a script is a sequence of them, often inside a transaction.

## How It Works Internally

1. The interpreter executes statements **top to bottom**.
2. Compound statements evaluate a header (`if amount > 0:`) and then run their indented **block**.
3. Python uses **indentation** to define blocks; Java/C use `{ }`; SQL uses `;` to end statements.
4. Control-flow statements (`if`, `for`, `return`, `break`, `raise`) change which statement runs next.

## Visual Explanation

![Simple and compound statements](images/courses/c01/statement-types.svg "Simple and compound statements")

## Practical Implementation

Try it yourself:

```python
import ast

code = """
total = 0
for amount in [100, 250, 50]:
    if amount > 60:
        total += amount
print(total)
"""
for node in ast.parse(code).body:
    print(type(node).__name__, "statement")
exec(code)
```

## Expected Output

```output
Assign statement
For statement
Expr statement
350
```

The program has three top-level statements: an assignment, a `for` (compound, containing an `if`) and an expression statement that calls `print`. Then the code runs and prints 350.

## Comparisons

| Simple statement | Compound statement |
|---|---|
| One line | Header + indented block |
| `x = 1`, `import os`, `return x` | `if`, `for`, `while`, `def`, `try`, `with` |

## Common Mistakes

- Mixing tabs and spaces → `IndentationError`.
- Forgetting `;` between SQL statements in a script.
- Code placed after `return` in a function — it never runs.

## Interview Questions

### Q: What is a statement?
> level: Basic | type: Definition | exp: Fresher

A complete instruction that performs an action, such as an assignment, import, `if`, loop or `return`. A program is a sequence of statements.

### Q: How does Python define a block of statements?
> level: Basic | type: Conceptual | exp: Fresher

By indentation. All statements indented under a header like `if ...:` belong to that block. Other languages use braces `{ }`.

### Q: What is the difference between simple and compound statements?
> level: Intermediate | type: Comparison | exp: 1–2 years

A simple statement is a single instruction on one logical line (`x = 1`). A compound statement contains other statements in a block and controls when they run (`if`, `for`, `while`, `def`, `try`).

## Practice

1. Count the statements in a 10-line script you wrote.
2. Write a `try` statement that catches a missing file.

## Summary

- Statement = **an action**.
- Simple vs compound (with a block).
- Statements run in order unless control flow changes it.
