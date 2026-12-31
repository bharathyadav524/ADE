---
id: c02-t030
title: "What is input() and print()?"
status: published
sample: false
difficulty: Beginner
version: 1.0.0
updated: 2026-12-09
tags: [python, variables-data-types, what-is-input-and-print]
objectives:
  - Give a short, accurate interview definition.
  - Explain how it works internally, with a diagram.
  - Apply it correctly in code and avoid common mistakes.
prerequisites: [c02-t029]
related: [c02-t016]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Rewritten with a textbook definition, topic-specific visual, verified code output and interview Q&A.
---

## Interview Question

**What is input() and print()?**

## Technical Definition

`input()` reads one line of text from **standard input** (usually the keyboard), removes the trailing newline and **always returns a `str`**; an optional prompt is shown first. `print()` converts objects to text with `str()` and writes them to **standard output**, separated by `sep` (default a space) and followed by `end` (default a newline).

## Detailed Explanation

**`input(prompt="")`**

1. Writes the prompt to standard output without a newline.
2. Waits until the user presses Enter.
3. Returns the line **as a string**, without the newline.
4. Raises `EOFError` if input ends (for example, when stdin is a closed pipe).

Because it always returns `str`, numbers must be converted explicitly: `age = int(input("Age: "))`.

**`print(*objects, sep=" ", end="\n", file=sys.stdout, flush=False)`**

| Parameter | Purpose | Example |
|---|---|---|
| `*objects` | Any number of values, converted with `str()` | `print("Total:", 10)` |
| `sep` | Text between values | `sep="-"` |
| `end` | Text after the last value | `end=""` |
| `file` | Where to write | `file=sys.stderr` |
| `flush` | Write immediately | Progress messages |

## Simple Explanation

`input()` asks the user a question and gives you their answer as text. `print()` shows information on the screen. If the answer should be a number, convert it with `int()` or `float()`.

## Why It Matters

These are the first tools for interactive scripts, quick debugging and command-line utilities. Forgetting that `input()` returns text is one of the most common beginner bugs.

## How It Works Internally

1. `input("Enter your name: ")` shows the prompt and waits.
2. The user types `Asha` and presses Enter; Python returns `"Asha"`.
3. `int(input("Enter your age: "))` converts the typed text `"24"` into the integer 24.
4. `print("Hello,", name)` converts each value to text, joins them with a space and adds a newline.

## Visual Explanation

```mermaid
flowchart LR
  K["Keyboard"] --> STDIN["Standard input"]
  STDIN --> IN["input() returns str"]
  IN --> CONV["int() / float() if a number is needed"]
  CONV --> LOGIC["Program logic"]
  LOGIC --> PR["print(): str() + sep + end"]
  PR --> STDOUT["Standard output"]
  STDOUT --> SCR["Screen"]
```

Everything that comes in through `input()` is text. Conversion happens in your code before calculation, and `print()` turns results back into text for display.

## Real-World Example

A support script asks `ticket_id = input("Ticket ID: ").strip()` and prints the ticket status. In automated jobs there is no keyboard, so production scripts take values from command-line arguments or configuration instead of `input()`.

## Comparisons

| | `input()` | `print()` |
|---|---|---|
| Direction | Reads from standard input | Writes to standard output |
| Returns | `str` | `None` |
| Common pitfall | Forgetting to convert to `int` | Forgetting `sep`/`end` options |

## Practical Implementation

```python
name = input("Enter your name: ")
age = int(input("Enter your age: "))
print("Hello,", name)
print("Next year you will be", age + 1)
print("a", "b", "c", sep="-", end="!\n")
```

## Expected Output

```text
Enter your name: Asha
Enter your age: 24
Hello, Asha
Next year you will be 25
a-b-c!
```

`Asha` and `24` are what the user types. The program was run with these inputs supplied, and its output was checked.

## Common Mistakes

- Doing maths on `input()` without converting: `input() + 1` raises `TypeError`.
- Expecting `print()` to return the text; it returns `None`.
- Using `input()` in scheduled or automated jobs, where nobody can type.

## Troubleshooting

`ValueError: invalid literal for int()` after `int(input())` means the user typed non-numeric text. Loop until the input is valid: `while True:` / `try: age = int(input(...)); break` / `except ValueError: print("Please enter a number")`.

## Interview Questions

### Q: What does input() return?
> level: Basic | type: Definition | exp: Fresher

Always a string containing the typed line without the trailing newline.

### Q: How do you print values separated by commas without a newline?
> level: Intermediate | type: Coding | exp: 1–2 years

`print(a, b, c, sep=",", end="")`.

### Q: Why should production scripts avoid input()?
> level: Advanced | type: Production engineering | exp: 3–4 years

Automated runs have no interactive user, so `input()` blocks or raises `EOFError`. Use command-line arguments (`argparse`), environment variables or configuration files instead.

## Practice

1. Ask for two numbers and print their sum.
2. Print the numbers 1 to 5 on one line separated by commas.
3. Add validation that repeats the question until a valid number is entered.

## Guided Textbook Review

**Definition to remember:** `input()` reads one line of text from **standard input** (usually the keyboard), removes the trailing newline and **always returns a `str`**; an optional prompt is shown first. `print()` converts objects to text with `str()` and writes them to **standard output**, separated by `sep` (default a space) and followed by `end` (default a newline).

**Learning method:** Read the technical explanation above. Trace the input through each operation in the code example. Predict the output before checking it. Then change one value, execute again and explain why the output changed.

**Interview check:** Define What is input() and print()? in your own words. Explain the relevant Python behavior, show the example from this lesson, and identify a practical mistake to avoid.

**Module context:** Variables & Data Types. Connect this concept to the previous lesson and explain where it is useful in a small Python application.

![Concept illustration for Variables & Data Types](/images/courses/c02/concept-02.png)

*Conceptual illustration for this module; exact behavior is described by the code and technical explanation.*

**Practice:** (1) Reproduce the output. (2) Modify the input. (3) Explain the result. (4) If it fails, use the traceback to identify the error type and line.

## Summary

- `input()` always returns `str`; convert explicitly.
- `print()` uses `str()`, `sep` and `end`, and returns `None`.
- Use arguments or configuration instead of `input()` in automation.
