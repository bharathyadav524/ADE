---
id: c01-t035
title: "What is Machine Code?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [programming, machine-code, cpu]
objectives:
  - "Define machine code and instruction sets."
  - "Explain why machine code is CPU-specific."
  - "Relate machine code to bytecode."
prerequisites: [c01-t034]
related: [c01-t036]
glossary:
  - term: "Machine code"
    definition: "Binary instructions defined by a CPU's instruction set that the processor executes directly."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Machine Code?**

## Technical Definition

**Machine code** is the set of binary instructions that a CPU executes directly. Each instruction is an **opcode** plus operands defined by the CPU's **instruction set architecture (ISA)**, such as x86-64 or ARM64. It is the final form of every program, whatever language it was written in.

## Simple Explanation

The CPU only understands numbers. Machine code is the list of numbers meaning things like "load this", "add these", "jump there". Programmers almost never write it by hand; compilers produce it.

## Why It Matters

It explains real deployment problems: a binary built for x86 will not run on an ARM machine (for example some cloud VMs or Apple Silicon) without recompiling or emulation. Docker images and Python wheels are published per architecture for this reason.

## How It Works Internally

1. A compiler (or JIT compiler) translates code into instructions from the CPU's ISA.
2. Each instruction is encoded as bytes, e.g. an opcode for "add" followed by register numbers.
3. The bytes are stored in an executable file (`.exe`, ELF) and loaded into RAM.
4. The CPU fetches, decodes and executes them one by one.

## Visual Explanation

![Machine code is the lowest level of every program](images/courses/c01/language-levels.svg "Machine code is the lowest level of every program")

## Practical Implementation

Python reports the machine's architecture and shows how an instruction is just bytes:

```python
import platform

print("Architecture:", platform.machine())

instruction = bytes([0x48, 0x01, 0xD8])      # x86-64: add rax, rbx
print("Hex:   ", instruction.hex(" ").upper())
print("Binary:", " ".join(f"{b:08b}" for b in instruction))
```

## Expected Output

```output
Architecture: x86_64
Hex:    48 01 D8
Binary: 01001000 00000001 11011000
```

The architecture line depends on your computer (`x86_64`, `AMD64` or `arm64`). The three bytes are the real x86-64 encoding of `add rax, rbx`.

## Comparisons

| Machine code | Bytecode |
|---|---|
| Runs directly on the CPU | Runs on a virtual machine (JVM, Python VM) |
| CPU-specific | Portable across CPUs |
| Output of C/C++/Go compilers | Output of `javac`, CPython |

## Common Mistakes

- Saying Python compiles to machine code — CPython compiles to bytecode that its virtual machine interprets.
- Shipping one binary to servers with different CPU architectures.
- Confusing assembly (readable mnemonics like `add`) with machine code (the bytes).

## Interview Questions

### Q: What is machine code?
> level: Basic | type: Definition | exp: Fresher

Binary instructions from a CPU's instruction set that the processor executes directly. Every program, in any language, is eventually executed as machine code.

### Q: Why does a program compiled for x86 not run on ARM?
> level: Intermediate | type: Internal working | exp: 1–2 years

Each CPU family has a different instruction set and encoding. The bytes that mean "add" on x86 mean something else, or nothing, on ARM. The program must be recompiled for ARM or run through an emulator.

### Q: How is bytecode different from machine code?
> level: Intermediate | type: Comparison | exp: 1–2 years

Bytecode is an intermediate instruction format for a virtual machine (JVM, Python VM), so the same file runs on any CPU that has the VM. Machine code is for one specific CPU and runs directly without a VM.

## Practice

1. Print your machine's architecture and look it up.
2. Convert the byte `0xD8` to binary by hand and check with Python.

## Summary

- Machine code = **binary CPU instructions**.
- It is **architecture-specific** (x86, ARM).
- Bytecode is a portable layer above it.
