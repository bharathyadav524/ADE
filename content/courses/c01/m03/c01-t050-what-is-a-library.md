---
id: c01-t050
title: "What is a Library?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [programming, libraries, python]
objectives:
  - "Define a library and how it differs from a framework."
  - "Install and pin library versions."
  - "Know key data engineering libraries."
prerequisites: [c01-t049]
related: [c01-t051]
glossary:
  - term: "Library"
    definition: "A collection of pre-written, reusable code (modules/packages) that programs call to perform common tasks."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Library?**

## Technical Definition

A **library** is a collection of pre-written, tested, reusable code — usually one or more packages — that your program calls to perform common tasks. Python has the **standard library** (json, csv, datetime, pathlib) bundled with Python, and **third-party libraries** (pandas, requests, pyspark) installed from PyPI with `pip`.

## Simple Explanation

A library is a toolbox someone else built. You do not build your own hammer; you take it from the box and use it.

## Why It Matters

Data engineers rely on libraries for everything: `pandas` and `pyspark` for processing, `requests` for APIs, `pyodbc`/`sqlalchemy` for databases, `azure-storage-blob` for Azure. Managing versions (requirements.txt, virtual environments) prevents "works on my machine" failures.

## How It Works Internally

1. `pip install pandas==2.2.3` downloads the package from PyPI into the active environment's `site-packages`.
2. Its dependencies (NumPy etc.) are installed too.
3. `import pandas` loads it like any module.
4. `requirements.txt` or a lock file records exact versions so every environment installs the same code.
5. **Virtual environments** (`python -m venv .venv`) keep each project's libraries separate.

## Visual Explanation

![Where a library fits](images/courses/c01/module-package-library.svg "Where a library fits")

## Practical Implementation

Try it yourself:

```python
import json, csv, io, statistics
from importlib import metadata

data = io.StringIO("city,amount\nHyderabad,500\nPune,300\n")
rows = list(csv.DictReader(data))
amounts = [int(r["amount"]) for r in rows]
print(json.dumps({"rows": len(rows), "mean": statistics.mean(amounts)}))

try:
    print("pip version:", metadata.version("pip").split(".")[0] + ".x")
except metadata.PackageNotFoundError:
    print("pip not installed")
```

## Expected Output

```output
{"rows": 2, "mean": 400}
pip version: 26.x
```

Everything above comes from the standard library — nothing extra to install. The pip version line will show your installed major version.

## Comparisons

| Library | Framework |
|---|---|
| **You** call the library | The framework calls **your** code (inversion of control) |
| pandas, requests | Django, Flask, Spark (driver calls your functions) |
| Use pieces you need | Provides the structure of the application |

## Common Mistakes

- Installing into the global Python instead of a virtual environment.
- Not pinning versions — a new release breaks the pipeline.
- Using a heavy library for a one-line task that the standard library already does.

## Interview Questions

### Q: What is a library?
> level: Basic | type: Definition | exp: Fresher

A collection of reusable pre-written code that programs call to do common tasks, such as pandas for data analysis or requests for HTTP.

### Q: What is the difference between a library and a framework?
> level: Intermediate | type: Comparison | exp: 1–2 years

With a library, your code is in control and calls it. With a framework, the framework controls the flow and calls your code at defined points — inversion of control.

### Q: How do you make Python library versions reproducible across environments?
> level: Intermediate | type: Production engineering | exp: 1–2 years

Use a virtual environment per project and pin exact versions in requirements.txt (or a lock file with Poetry/uv). Install with `pip install -r requirements.txt` in CI/CD and production. On Databricks, attach pinned libraries to the cluster or job.

## Practice

1. Create a virtual environment and install `requests`.
2. Run `pip freeze > requirements.txt` and read the file.

## Summary

- Library = **reusable code you call**.
- Standard library vs third-party (PyPI).
- Pin versions and use virtual environments.
