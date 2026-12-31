---
id: c01-t049
title: "What is a Module?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [programming, modules, python]
objectives:
  - "Define a module and how import works."
  - "Organize code into modules."
  - "Use `if __name__ == \"__main__\"`."
prerequisites: [c01-t048]
related: [c01-t050]
glossary:
  - term: "Module"
    definition: "A single file of code (.py) whose functions, classes and variables can be imported into other code."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Module?**

## Technical Definition

A **module** is a single file of code — in Python, any `.py` file — that groups related functions, classes and variables so other code can **import** and reuse them. A folder of modules with an `__init__.py` is a **package**. Python finds modules using `sys.path` and runs a module's top-level code only once per process, caching it in `sys.modules`.

## Simple Explanation

Instead of one huge 3,000-line script, you keep cleaning functions in `cleaning.py` and loading functions in `loader.py`, like separate drawers for different tools.

## Why It Matters

Production data code is split into modules: `config.py`, `extract.py`, `transform.py`, `load.py`. This makes testing and code review practical. In Databricks you import shared modules from repos instead of copying functions between notebooks.

## How It Works Internally

1. `import cleaning` searches `sys.path` (current folder, installed packages) for `cleaning.py`.
2. Python compiles it to bytecode and executes its top-level code once.
3. The module object is cached in `sys.modules`; later imports reuse it.
4. Names are accessed with the module prefix: `cleaning.trim_names()`.
5. `__name__` is `"__main__"` when a file is run directly and the module name when imported.

## Visual Explanation

![Modules build packages and libraries](images/courses/c01/module-package-library.svg "Modules build packages and libraries")

## Practical Implementation

Try it yourself:

```python
from pathlib import Path
import sys

Path("cleaning.py").write_text(
    "def trim_names(names):\n"
    "    return [n.strip().title() for n in names]\n"
    "\n"
    "if __name__ == '__main__':\n"
    "    print('run directly, not imported')\n"
)
sys.path.insert(0, ".")

import cleaning
print(cleaning.trim_names(["  bharath ", "ASHA"]))
print("Module name:", cleaning.__name__)
print("Cached:", "cleaning" in sys.modules)
```

## Expected Output

```output
['Bharath', 'Asha']
Module name: cleaning
Cached: True
```

## Comparisons

| Module | Package | Library |
|---|---|---|
| One `.py` file | Folder of modules | Published reusable code (one or more packages) |
| `cleaning.py` | `etl/` with `__init__.py` | `pandas`, `requests` |

## Common Mistakes

- Naming your file like a library (`pandas.py`, `json.py`) — it shadows the real one.
- Circular imports (a imports b, b imports a).
- Running code at import time (connecting to databases) instead of in functions.

## Interview Questions

### Q: What is a module?
> level: Basic | type: Definition | exp: Fresher

A file of code (`.py`) containing functions, classes and variables that can be imported and reused by other code.

### Q: What does `if __name__ == "__main__":` do?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Code under it runs only when the file is executed directly, not when it is imported. This lets a module provide reusable functions and also act as a runnable script.

### Q: How does Python find a module during import?
> level: Intermediate | type: Internal working | exp: 1–2 years

It checks `sys.modules` cache first, then searches `sys.path`: the script's folder, PYTHONPATH entries and site-packages. The first match is loaded and cached.

## Practice

1. Move two of your functions into `utils.py` and import them.
2. Create a file named `random.py` and see how it breaks `import random` — then delete it.

## Summary

- Module = **one importable file**.
- Imported once, cached in `sys.modules`.
- Use `__main__` guard for script code.
