---
id: c01-t038
title: "What is the Difference Between Compiler and Interpreter?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [programming, compiler, interpreter]
objectives:
  - "Compare compilers and interpreters clearly."
  - "Explain hybrid approaches (bytecode + JIT)."
  - "Choose the right model for a scenario."
prerequisites: [c01-t037]
related: [c01-t039]
glossary:
  - term: "Hybrid execution"
    definition: "Compiling to bytecode and then interpreting or JIT-compiling it, as Java and Python do."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is the Difference Between Compiler and Interpreter?**

## Technical Definition

A **compiler** translates the whole program into machine code or bytecode **before** execution; an **interpreter** executes code **during** run time, statement by statement. Most modern languages are **hybrid**: Java compiles to bytecode and the JVM JIT-compiles hot code; CPython compiles to bytecode and interprets it.

## Simple Explanation

Compiler: translate the whole book first, then read fast. Interpreter: translate sentence by sentence while reading. Hybrid: translate to a simple common language first, then translate the most-read pages fully.

## Why It Matters

This explains common observations: Spark jobs (JVM) get faster after warm-up because of JIT; Python notebooks start instantly but loops are slow; a Go binary deploys as a single file with no runtime needed.

## How It Works Internally

1. **Compiled** (C, Go): source → compiler → native executable → runs directly on the CPU.
2. **Interpreted** (Bash): interpreter reads and executes each line.
3. **Bytecode + VM** (Python): source → bytecode → virtual machine executes.
4. **Bytecode + JIT** (Java, Scala, C#): source → bytecode → JVM/CLR compiles hot paths to machine code at run time.

## Visual Explanation

![Compiler and interpreter side by side](images/courses/c01/compiler-vs-interpreter.svg "Compiler and interpreter side by side")

## Practical Implementation

Compare an interpreted loop with a built-in function implemented in compiled C:

```python
import timeit

nums = list(range(1_000_000))

def python_loop():
    total = 0
    for n in nums:
        total += n
    return total

t_loop = timeit.timeit(python_loop, number=5)
t_sum = timeit.timeit(lambda: sum(nums), number=5)
print("Same result:", python_loop() == sum(nums))
print("Built-in sum (compiled C) faster:", t_sum < t_loop)
```

## Expected Output

```output
Same result: True
Built-in sum (compiled C) faster: True
```

Exact timings vary by machine, so the program prints only the comparison. The built-in `sum` runs in compiled C and is typically several times faster.

## Comparisons

| Point | Compiler | Interpreter |
|---|---|---|
| Translation | Whole program, before running | While running |
| Output | Executable / bytecode file | No separate file (usually) |
| Error detection | Many at compile time | At run time |
| Speed | Faster execution | Slower execution |
| Startup / iteration | Build step needed | Immediate |
| Examples | C, C++, Go, Rust | Python (CPython), Bash, JavaScript (with JIT) |

## Common Mistakes

- Classifying languages too rigidly — implementation matters (CPython vs PyPy).
- Saying interpreters find no errors early — CPython still reports syntax errors before running.
- Choosing a language only for raw speed when development time and libraries matter more.

## Interview Questions

### Q: What is the difference between a compiler and an interpreter?
> level: Basic | type: Comparison | exp: Fresher

A compiler translates the whole program before running and produces an executable or bytecode; execution is fast and many errors are found early. An interpreter executes code line by line at run time; it starts quickly but runs slower and finds errors when the line executes.

### Q: Is Java compiled or interpreted?
> level: Intermediate | type: Internal working | exp: 1–2 years

Both. `javac` compiles source to bytecode; the JVM interprets it and its JIT compiler converts frequently used code to machine code at run time.

### Q: Why does a Spark job often run faster on later stages or reruns?
> level: Advanced | type: Internal working | exp: 3–4 years

Spark executors are JVMs. Hot code paths get JIT-compiled to machine code after warm-up, and Spark also generates optimized bytecode for query stages. Caching and warm executors add to the effect.

## Practice

1. Rerun the timing example with 5 million numbers.
2. Classify Go, Scala, Bash and SQL Server T-SQL by execution model.

## Summary

- Compiler = **translate first**; interpreter = **translate while running**.
- Java and Python are **hybrid** (bytecode).
- Use compiled engines (Spark, SQL, NumPy) for heavy data work.
