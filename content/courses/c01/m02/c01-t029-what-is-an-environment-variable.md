---
id: c01-t029
title: "What is an Environment Variable?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-10
tags: [computer-science, operating-systems, what-is-an-environment-variable]
objectives:
  - "Explain environment variables and the PATH variable."
  - "Read and set environment variables in PowerShell, Bash and Python."
  - "Use environment variables for configuration and secrets safely."
prerequisites: [c01-t028]
related: [c01-t030]
glossary:
  - term: "Environment variable"
    definition: "A named value stored by the OS for a process and its children, used for configuration such as PATH or connection settings."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-10
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is an environment variable?**

## Technical Definition

An **environment variable** is a **name–value pair** that the OS provides to a process, for example `PATH`, `HOME`, `TEMP` or `APP_ENV=production`. Each process gets a **copy** of its parent’s environment when it starts. Programs read these values for configuration without hard-coding them in the code.

## Simple Explanation

Environment variables are **sticky notes** the OS hands to every program when it starts: “here is where programs are installed (`PATH`)”, “this is the test environment (`APP_ENV=test`)”. Change the note, and the same code behaves differently — no code change needed.

## Why It Matters

The same pipeline code runs in dev, test and production by reading values such as storage account name or log level from environment variables. Docker, Kubernetes, GitHub Actions, Azure App Service and Databricks all inject configuration this way.

## How It Works Internally

1. The OS stores system-wide and user-level variables (Windows: System Properties; Linux: shell profiles such as `~/.bashrc`).
2. When a process starts, it receives a copy of its parent’s environment.
3. Changes made inside a process affect **only that process and its future children**, not the parent or other programs.
4. **PATH** is a list of folders the shell searches, in order, to find commands such as `python` or `git`.

## Visual Explanation

```mermaid
flowchart LR
  OS["OS / user settings<br/>PATH, TEMP, APP_ENV"] --> SH["Terminal (shell)<br/>gets a copy"]
  SH --> PY["python job.py<br/>gets a copy"]
  PY --> CH["child process<br/>gets a copy"]
  PY -. "changes stay here" .-> PY
```

## Practical Implementation

```python
import os

os.environ["APP_ENV"] = "test"                  # set for this process only
env = os.environ.get("APP_ENV", "dev")          # read with a default
log_level = os.environ.get("LOG_LEVEL", "INFO") # not set -> default used

print("Environment:", env)
print("Log level:", log_level)
print("PATH has", len(os.environ["PATH"].split(os.pathsep)), "folders")
```

## Expected Output

```output
Environment: test
Log level: INFO
PATH has 14 folders
```

The PATH count depends on your machine. Setting variables in the shell:

| Task | PowerShell | Bash |
|---|---|---|
| Show one | `$env:PATH` | `echo $PATH` |
| Set (this session) | `$env:APP_ENV = "test"` | `export APP_ENV=test` |
| Show all | `Get-ChildItem env:` | `env` |

## Comparisons

| Environment variable | Config file |
|---|---|
| Set outside the code by the platform | Stored as a file (YAML, JSON, .env) |
| Easy to change per environment | Easy to version and review |
| Good for small values and secrets injected at runtime | Good for larger structured settings |

## Common Mistakes

- **Setting a variable in one terminal and expecting another terminal to see it.** Each process has its own copy; reopen the terminal after changing system variables.
- **Committing secrets in `.env` files to Git.** Add `.env` to `.gitignore`; in production use **Azure Key Vault** or managed identity.
- **“python is not recognized”** — Python’s folder is not in `PATH`.

## Interview Questions

### Q: What is an environment variable?
> level: Basic | type: Definition | exp: Fresher

It is a named value the OS gives to a process, such as `PATH` or `APP_ENV`. Programs read it to configure behaviour without changing code. Child processes inherit a copy.

### Q: What is the PATH variable and why do we get “command not found”?
> level: Intermediate | type: Troubleshooting | exp: Fresher

PATH is a list of folders the shell searches for executables. If a program’s folder is not in PATH, the shell cannot find it and reports “command not found” or “is not recognized”. Fix by adding the folder to PATH (and opening a new terminal) or using the full path.

### Q: How should a data pipeline handle configuration and secrets across dev, test and prod?
> level: Advanced | type: Production engineering | exp: 3–4 years

Keep code identical across environments and read environment-specific values (storage names, endpoints, log level) from environment variables or parameter files supplied by the deployment pipeline. Never store secrets in code or Git: keep them in Azure Key Vault and access them with a managed identity, or inject them at runtime from the CI/CD secret store. Validate required variables at start-up and fail fast with a clear message.

## Practice

1. In PowerShell, run `$env:USERNAME`. What do you see?
2. Change the Python example to read `DATA_FOLDER` with default `"./data"`.

## Summary

- Environment variables are **name–value settings** given to each process.
- **PATH** tells the shell where to find programs.
- Use them for **configuration**; keep **secrets** in a vault.
