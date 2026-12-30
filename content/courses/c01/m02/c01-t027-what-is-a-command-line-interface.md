---
id: c01-t027
title: "What is a Command-Line Interface?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-10
tags: [computer-science, operating-systems, what-is-a-command-line-interface]
objectives:
  - "Explain what a command-line interface is."
  - "Use basic PowerShell and Bash commands."
  - "Know why engineers rely on the CLI."
prerequisites: [c01-t026]
related: [c01-t028]
glossary:
  - term: "Command-line interface (CLI)"
    definition: "A text-based way to control a computer by typing commands into a shell such as PowerShell or Bash."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-10
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is a command-line interface?**

## Technical Definition

A **command-line interface (CLI)** lets you control the computer by **typing text commands** into a **shell** (PowerShell, CMD, Bash, Zsh). The shell reads the command, finds the program, runs it as a process and shows its text output. Many tools also provide their own CLI, such as `git`, `az` (Azure CLI), `docker`, `kubectl` and `databricks`.

## Simple Explanation

A GUI is like ordering by **pointing at pictures on a menu**. The CLI is like **telling the waiter exactly what you want** in words. It takes learning, but it is faster, precise and can be repeated or automated.

## Why It Matters

Engineers use the CLI daily: pushing code with Git, deploying with Azure CLI, running Spark jobs, checking servers over SSH (which usually have no GUI). Anything you type in a CLI can be saved into a **script** and run automatically by a pipeline.

## How It Works Internally

1. You type `git status` and press Enter.
2. The shell splits the line into a **command** (`git`) and **arguments** (`status`).
3. It finds the program using the **PATH** environment variable.
4. The OS starts it as a **process**, connecting its **stdin, stdout and stderr** to your terminal.
5. The program prints output and exits with an **exit code** (0 = success).

You can chain commands with **pipes**: the output of one becomes the input of the next.

## Visual Explanation

![How the OS runs a command](images/courses/c01/program-execution.svg "The shell finds the program using PATH and the OS starts it as a process")

## Practical Implementation

The same tasks in PowerShell (Windows) and Bash (Linux):

| Task | PowerShell | Bash |
|---|---|---|
| Where am I? | `Get-Location` (or `pwd`) | `pwd` |
| List files | `Get-ChildItem` (or `ls`) | `ls -l` |
| Change folder | `cd projects` | `cd projects` |
| Show a file | `Get-Content sales.csv` | `cat sales.csv` |
| Count lines | `(Get-Content sales.csv).Count` | `wc -l < sales.csv` |
| Find text | `Select-String "error" app.log` | `grep "error" app.log` |
| Last exit code | `$LASTEXITCODE` | `echo $?` |

Example in Bash:

```bash
printf "order_id,amount\n101,500\n102,300\n" > sales.csv
wc -l < sales.csv
grep "102" sales.csv
```

## Expected Output

```output
3
102,300
```

The file has 3 lines (header + 2 rows), and `grep` prints the line containing `102`.

## Comparisons

| CLI | GUI |
|---|---|
| Type commands | Click buttons and menus |
| Fast for experts, scriptable | Easy for beginners, visual |
| Works over SSH on servers | Needs a desktop session |
| Repeatable and automatable | Hard to automate |

## Common Mistakes

- **Running a command in the wrong folder.** Check with `pwd` / `Get-Location` first.
- **Ignoring spaces in paths** — wrap them in quotes: `cd "C:\My Projects"`.
- **Running destructive commands without checking**, for example `rm -rf` on the wrong path.

## Interview Questions

### Q: What is a CLI?
> level: Basic | type: Definition | exp: Fresher

A command-line interface is a text-based interface where you type commands into a shell such as PowerShell or Bash. The shell runs programs and shows their text output. Examples of CLI tools: git, az, docker, kubectl.

### Q: What are stdin, stdout and stderr?
> level: Intermediate | type: Internal working | exp: 1–2 years

They are the three standard streams of a process: **stdin** is input (keyboard or a pipe), **stdout** is normal output, and **stderr** is error output. Keeping errors separate lets you redirect them, for example `python job.py > out.log 2> err.log`.

### Q: Why is the CLI important for CI/CD and automation?
> level: Advanced | type: Production engineering | exp: 3–4 years

Pipelines run without a human or screen, so every step must be a command: `npm run build`, `az deployment group create`, `databricks bundle deploy`, `pytest`. CLI commands are repeatable, version-controlled in YAML or scripts, and report success with exit codes, which the pipeline uses to stop on failure.

## Practice

1. Open PowerShell and run `Get-Location`, then `Get-ChildItem`.
2. Write the Bash command to count lines in `app.log` that contain `ERROR`.

## Summary

- The CLI controls the computer with **typed commands** in a **shell**.
- The shell finds programs via **PATH** and reports **exit codes**.
- CLI commands are the building blocks of **automation**.
