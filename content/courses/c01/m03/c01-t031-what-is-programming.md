---
id: c01-t031
title: "What is Programming?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [programming, fundamentals, problem-solving]
objectives:
  - "Define programming precisely."
  - "Turn a real problem into steps (an algorithm)."
  - "Write and run a small program that solves it."
prerequisites: [c01-t030]
related: [c01-t032]
glossary:
  - term: "Programming"
    definition: "Writing precise instructions, in a language a computer can run, that turn input into the required output."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Programming?**

## Technical Definition

**Programming** is the process of designing a step-by-step solution (an **algorithm**) for a problem and expressing it as **source code** in a programming language so that a computer can execute it. It includes understanding the requirement, designing logic, writing code, testing it and fixing defects.

## Simple Explanation

A computer is very fast but has no common sense. Programming is writing a recipe so exact that a machine can follow it with no guessing. "Find total sales per city" becomes: read each order → look at its city → add the amount to that city's total → print the totals.

## Why It Matters

Every data engineering job is programming: Python scripts that clean files, SQL that builds tables, PySpark jobs that process billions of rows, and pipeline expressions in Azure Data Factory. Interviewers test whether you can break a problem into steps before you type code.

## How It Works Internally

1. **Understand the requirement** — inputs, expected output, rules and edge cases (empty file, bad value).
2. **Design an algorithm** — ordered, unambiguous steps. Write it in plain English or pseudocode first.
3. **Write source code** — express the steps with variables, conditions, loops and functions.
4. **Translate** — a compiler or interpreter converts the code into instructions the CPU can execute.
5. **Test and debug** — compare actual output with expected output, fix logic errors, repeat.

## Visual Explanation

![From a business question to a tested program](images/courses/c01/programming-flow.svg "From a business question to a tested program")

## Practical Implementation

The requirement: total the sales per city. The algorithm is written as comments, then each comment becomes code.

```python
orders = [("Hyderabad", 500), ("Chennai", 300), ("Hyderabad", 250), ("Pune", 400)]

totals = {}                      # 1. start with empty totals
for city, amount in orders:      # 2. look at every order
    totals[city] = totals.get(city, 0) + amount   # 3. add to that city
for city in sorted(totals):      # 4. print in a fixed order
    print(city, totals[city])
```

## Expected Output

```output
Chennai 300
Hyderabad 750
Pune 400
```

## Comparisons

| Programming | Coding |
|---|---|
| Whole process: understand, design, write, test, maintain | Mainly the act of writing code |
| Starts before the keyboard (algorithm) | Starts at the keyboard |
| Includes debugging and testing | Often used loosely for the same thing |

## Common Mistakes

- Starting to type before the steps are clear — leads to messy, buggy code.
- Testing only the "happy path"; real data has empty values, duplicates and wrong types.
- Confusing "it runs" with "it is correct" — always compare with a known expected result.

## Interview Questions

### Q: What is programming?
> level: Basic | type: Definition | exp: Fresher

Programming is designing an algorithm for a problem and writing it as source code in a programming language so a computer can execute it. It covers understanding the requirement, writing the logic, testing and debugging.

### Q: What is an algorithm, and how is it different from a program?
> level: Basic | type: Comparison | exp: Fresher

An algorithm is the language-independent list of steps that solves a problem. A program is that algorithm written in a specific language (Python, Java, SQL) so a machine can run it. One algorithm can be implemented in many languages.

### Q: How do you approach a new data task before writing code?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Clarify input, output and rules; look at sample data; list edge cases such as nulls, duplicates and bad formats; write the steps in pseudocode; define a small test with a known expected result; then code and test against it.

## Practice

1. Change the program to also print the number of orders per city.
2. Write the algorithm (in plain English) for finding the highest sale.

## Summary

- Programming = **algorithm + code + testing**.
- Think in steps first, then write code.
- A correct program matches the expected output for normal *and* edge cases.
