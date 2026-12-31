---
id: c01-t032
title: "What is a Programming Language?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [programming, languages, fundamentals]
objectives:
  - "Define a programming language and its parts."
  - "Name common languages used in data engineering."
  - "Explain syntax vs semantics."
prerequisites: [c01-t031]
related: [c01-t033]
glossary:
  - term: "Programming language"
    definition: "A formal language with fixed syntax and meaning used to write instructions a computer can execute."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Programming Language?**

## Technical Definition

A **programming language** is a formal language with defined **syntax** (rules for how code must be written) and **semantics** (what each valid statement means) used to write instructions that a computer can execute after translation by a compiler or interpreter. Examples: Python, Java, C, JavaScript, SQL, Scala.

## Simple Explanation

Humans speak Telugu or English, which are flexible and sometimes ambiguous. A computer needs a language with strict grammar where each sentence has exactly one meaning. A programming language is that strict middle language between you and the machine.

## Why It Matters

Data engineers use several languages daily: **Python** for scripts and PySpark, **SQL** for querying and transforming tables, **Scala** for some Spark work, **Bash/PowerShell** for automation and **YAML/JSON** for pipeline configuration. Choosing the right one for the task is an interview topic.

## How It Works Internally

1. You write text that follows the language's **syntax**.
2. A **lexer** splits the text into tokens (keywords, names, numbers, symbols).
3. A **parser** checks the grammar and builds a syntax tree.
4. The compiler or interpreter applies the **semantics** and produces machine code or bytecode.
5. The CPU (directly or through a virtual machine) executes the result.

## Visual Explanation

![How code is tokenized, parsed and translated](images/courses/c01/language-translation.svg "How code is tokenized, parsed and translated")

## Practical Implementation

Python's own tools show how code becomes tokens — the first step every language performs:

```python
import io, tokenize

source = "total = price * 2"
for tok in tokenize.generate_tokens(io.StringIO(source).readline):
    if tok.string.strip():
        print(tokenize.tok_name[tok.type], repr(tok.string))
```

## Expected Output

```output
NAME 'total'
OP '='
NAME 'price'
OP '*'
NUMBER '2'
```

## Comparisons

| Language | Typical use in data work | Type |
|---|---|---|
| Python | Scripts, APIs, PySpark, ML | General-purpose, interpreted |
| SQL | Query and transform tables | Declarative, domain-specific |
| Scala / Java | Spark internals, JVM services | Compiled to JVM bytecode |
| Bash / PowerShell | Automation, ops | Scripting |

## Common Mistakes

- Thinking SQL is "not a real language" — it is declarative: you say *what* you want, the engine decides *how*.
- Mixing up syntax errors (grammar) with logic errors (wrong result but valid code).
- Learning many languages shallowly instead of one deeply first.

## Interview Questions

### Q: What is a programming language?
> level: Basic | type: Definition | exp: Fresher

A formal language with strict syntax and semantics used to write instructions a computer can execute after a compiler or interpreter translates them. Examples: Python, Java, SQL.

### Q: What is the difference between syntax and semantics?
> level: Basic | type: Comparison | exp: Fresher

Syntax is the grammar — whether code is written correctly (e.g., a missing colon is a syntax error). Semantics is meaning — what valid code actually does. `total = price - qty` has correct syntax but wrong semantics if you needed multiplication.

### Q: What is the difference between imperative and declarative languages?
> level: Intermediate | type: Comparison | exp: 1–2 years

Imperative languages (Python, Java) describe *how*: step-by-step instructions and loops. Declarative languages (SQL) describe *what* result you want; the engine's optimizer chooses the steps, such as which index or join algorithm to use.

## Practice

1. Tokenize `if amount > 100: print(amount)` and list the token types.
2. Name one task where SQL is better than Python and one where Python is better.

## Summary

- A programming language has **syntax** (form) and **semantics** (meaning).
- Code is tokenized, parsed and translated before it runs.
- Data engineers mainly use **Python and SQL**.
