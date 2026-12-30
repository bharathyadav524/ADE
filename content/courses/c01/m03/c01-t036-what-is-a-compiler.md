---
id: c01-t036
title: What is a Compiler?
status: review
sample: false
difficulty: Beginner
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- programming-fundamentals
- what-is-a-compiler
objectives:
- Define what is a compiler in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t035
related:
- c01-t037
glossary:
- term: What is a Compiler
  definition: A compiler translates source code or an intermediate representation into another form, often machine
    code.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is a Compiler?**

## Technical Definition

A compiler translates source code or an intermediate representation into another form, often machine code.

## Detailed Explanation

Typical stages include parsing, semantic analysis, optimization and code generation.

**Important distinction:** Compiled languages may still use runtimes, JIT compilation or bytecode.

## Simple Explanation

Think about this example: A C compiler produces an executable from .c files. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A C compiler produces an executable from .c files. Understanding the mechanism helps explain why the system behaves this way: Typical stages include parsing, semantic analysis, optimization and code generation.

## How It Works Internally

1. **Identify the system or input.** A C compiler produces an executable from .c files.
2. **Understand the mechanism.** Typical stages include parsing, semantic analysis, optimization and code generation.
3. **Check the result and limitations.** Compiled languages may still use runtimes, JIT compilation or bytecode.

## Visual Explanation

This diagram shows how **What is a Compiler?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph C["Compiled (C, Go)"]
    S1["Source code"] --> CO["Compiler"] --> M["Machine code binary"] --> R1["CPU runs binary"]
  end
  subgraph I["Interpreted (Python)"]
    S2["Source .py"] --> BC["Bytecode .pyc"] --> VM["Python virtual machine<br/>executes line by line"]
  end
```

## Real-World Example

A C compiler produces an executable from .c files.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is a Compiler** | A compiler translates source code or an intermediate representation into another form, often machine code. |
| **Important limitation or related concept** | Compiled languages may still use runtimes, JIT compilation or bytecode. |

## Common Mistakes

- Compiled languages may still use runtimes, JIT compilation or bytecode.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is a Compiler?
> level: Basic | type: Definition | exp: Fresher

A compiler translates source code or an intermediate representation into another form, often machine code.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

Typical stages include parsing, semantic analysis, optimization and code generation.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Compiled languages may still use runtimes, JIT compilation or bytecode. For example, A C compiler produces an executable from .c files.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: Typical stages include parsing, semantic analysis, optimization and code generation.
3. Describe why this example is useful: A C compiler produces an executable from .c files.

## Summary

- A compiler translates source code or an intermediate representation into another form, often machine code.
- Compiled languages may still use runtimes, JIT compilation or bytecode.
