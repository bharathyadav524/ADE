---
id: c01-t042
title: "What is an Expression?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [programming, expressions, python]
objectives:
  - "Define an expression."
  - "Distinguish expressions from statements."
  - "Write readable expressions for data logic."
prerequisites: [c01-t041]
related: [c01-t043]
glossary:
  - term: "Expression"
    definition: "Any combination of values, variables, operators and function calls that evaluates to a single value."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is an Expression?**

## Technical Definition

An **expression** is any combination of values, variables, operators and function calls that **evaluates to a single value**. `5`, `price * qty`, `len(name) > 3` and `"A" if ok else "B"` are expressions. Expressions can be used wherever a value is expected.

## Simple Explanation

An expression is a question that gives an answer. `2 + 3` answers `5`. `city == "Pune"` answers `True` or `False`.

## Why It Matters

Data tools are full of expressions: SQL `CASE WHEN`, Spark `F.col("amount") * 1.18`, Azure Data Factory dynamic content like `@concat('sales_', pipeline().parameters.date)`, Excel formulas. Writing correct, readable expressions is daily work.

## How It Works Internally

1. The parser builds an **expression tree**: operators are nodes, operands are leaves.
2. Evaluation starts from the leaves (values, variable lookups, function results).
3. Operators are applied according to precedence until one value remains.
4. That value is returned to whatever used the expression (an assignment, a condition, an argument).

## Visual Explanation

![An expression evaluated as a tree](images/courses/c01/expression-tree.svg "An expression evaluated as a tree")

## Practical Implementation

Try it yourself:

```python
import ast

price, qty, discount = 500, 3, 0.1
total = price * qty * (1 - discount)
label = "bulk" if qty >= 3 else "single"
print("Total:", total, "| Label:", label)

tree = ast.parse("price * qty * (1 - discount)", mode="eval")
print(ast.dump(tree.body.op), "is the top operator")
print(eval("price * qty", {"price": 10, "qty": 4}))
```

## Expected Output

```output
Total: 1350.0 | Label: bulk
Mult() is the top operator
40
```

## Comparisons

| Expression | Statement |
|---|---|
| Produces a value | Performs an action |
| `price * qty` | `total = price * qty` |
| Can be passed to a function | Cannot be used as a value |
| `x if c else y` | `if c: ...` |

## Common Mistakes

- Over-long one-line expressions — split into named intermediate variables.
- Relying on precedence you are unsure of; add brackets.
- Using `eval()` on user input — it executes arbitrary code (security risk).

## Interview Questions

### Q: What is an expression?
> level: Basic | type: Definition | exp: Fresher

A combination of values, variables, operators and function calls that evaluates to one value, for example `price * qty` or `age >= 18`.

### Q: What is the difference between an expression and a statement?
> level: Basic | type: Comparison | exp: Fresher

An expression produces a value; a statement performs an action. `price * qty` is an expression; `total = price * qty` is an assignment statement that contains it.

### Q: How would you write a conditional expression in Python and in SQL?
> level: Intermediate | type: Coding | exp: 1–2 years

Python: `label = "high" if amount > 1000 else "low"`. SQL: `CASE WHEN amount > 1000 THEN 'high' ELSE 'low' END AS label`. Both evaluate to one value per row/use.

## Practice

1. Write an expression that is True when amount is between 100 and 500 inclusive.
2. Rewrite a nested `if` that sets a label as one conditional expression.

## Summary

- Expression = **evaluates to a value**.
- Built as a tree and evaluated by precedence.
- Used everywhere: SQL CASE, Spark columns, ADF dynamic content.
