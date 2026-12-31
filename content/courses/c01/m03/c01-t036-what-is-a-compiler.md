---
id: c01-t036
title: "What is a Compiler?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [programming, compiler, build]
objectives:
  - "Define a compiler and its phases."
  - "Explain compile-time vs run-time errors."
  - "Know compiled languages used in data platforms."
prerequisites: [c01-t035]
related: [c01-t037]
glossary:
  - term: "Compiler"
    definition: "A program that translates complete source code into machine code or bytecode before the program runs."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Compiler?**

## Technical Definition

A **compiler** is a program that translates the **entire source code** of a program into a lower-level form — machine code (C, Go, Rust) or bytecode (Java, Scala) — **before execution**. It checks syntax and types, optimizes the code and produces an output file that can be run repeatedly without recompiling.

## Simple Explanation

A compiler is like a translator who translates a whole book from English to Telugu before anyone reads it. Reading is then fast, and many mistakes are caught during translation.

## Why It Matters

Spark is written in Scala and runs on the JVM; Kafka in Java/Scala; many database engines in C/C++. Spark also compiles your DataFrame queries into optimized JVM bytecode (whole-stage code generation), which is why DataFrames beat row-by-row Python code.

## How It Works Internally

1. **Lexical analysis** — split text into tokens.
2. **Parsing** — check grammar and build a syntax tree.
3. **Semantic analysis** — check types and names (e.g. using an undeclared variable).
4. **Optimization** — remove waste, e.g. calculate `60*60*24` once at compile time.
5. **Code generation** — emit machine code or bytecode into an output file.

## Visual Explanation

![A compiler translates the whole file first](images/courses/c01/compiler-vs-interpreter.svg "A compiler translates the whole file first")

## Practical Implementation

Python has a compile step too. `compile()` checks the whole text first — a syntax error is found **before any line runs**:

```python
good = "x = 10\nprint(x * 2)"
bad = "print('start')\nx = = 10"

code = compile(good, "good.py", "exec")
exec(code)

try:
    compile(bad, "bad.py", "exec")
except SyntaxError as e:
    print("Compile error on line", e.lineno, "- nothing was executed")
```

## Expected Output

```output
20
Compile error on line 2 - nothing was executed
```

Notice that `start` was never printed: the whole file was rejected at compile time.

## Comparisons

| Compile-time error | Run-time error |
|---|---|
| Found before the program runs | Found while running |
| Syntax, type mismatch (in typed languages) | Divide by zero, missing file, null value |
| Program does not start | Program crashes part-way |

## Common Mistakes

- Believing compiled code has no bugs — a compiler cannot catch wrong business logic.
- Forgetting to recompile after changing source code.
- Assuming all compilers produce machine code — `javac` produces JVM bytecode.

## Interview Questions

### Q: What is a compiler?
> level: Basic | type: Definition | exp: Fresher

A program that translates the whole source code into machine code or bytecode before execution, checking syntax and types and producing a reusable output file.

### Q: What are the phases of a compiler?
> level: Intermediate | type: Internal working | exp: 1–2 years

Lexical analysis (tokens), parsing (syntax tree), semantic analysis (types and names), optimization, and code generation (machine code or bytecode).

### Q: What is a JIT compiler?
> level: Advanced | type: Internal working | exp: 3–4 years

A just-in-time compiler translates frequently-run bytecode into machine code while the program runs. The JVM does this, so Java/Scala/Spark code gets close to native speed after warm-up. PyPy is a JIT for Python.

## Practice

1. Write a file with a syntax error on line 3 and confirm lines 1–2 do not run.
2. Name the output file type produced by `javac`.

## Summary

- A compiler translates the **whole program before running**.
- Phases: tokens → parse → check → optimize → generate.
- It catches syntax/type errors early but not logic errors.
