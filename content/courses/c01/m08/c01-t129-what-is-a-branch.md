---
id: c01-t129
title: "What is a Branch?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [software-engineering, git, branch]
objectives:
  - "Define a branch."
  - "Create and switch branches."
  - "Know common branching strategies."
prerequisites: [c01-t128]
related: [c01-t130]
glossary:
  - term: "Branch"
    definition: "A movable pointer to a commit that represents an independent line of development."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Branch?**

## Technical Definition

A **branch** is a **movable, named pointer to a commit** representing an **independent line of development**. New commits on a branch move its pointer forward without affecting other branches. `HEAD` indicates the current branch. Teams use strategies such as **feature branches with pull requests (GitHub Flow)**, **GitFlow** (develop/release/hotfix branches) and **trunk-based development** (short-lived branches, frequent merges).

## Simple Explanation

A branch is a parallel copy of the story: you try a new chapter on the side, and only add it to the main book when it is ready.

## Why It Matters

Data engineers develop pipeline changes in feature branches (ADF Git mode requires it), open PRs to `main`, and use release branches or tags for production deployments. Branch policies enforce reviews and CI checks.

## How It Works Internally

1. `git branch feature/x` creates a pointer at the current commit.
2. `git switch feature/x` moves HEAD to it.
3. Commits advance only `feature/x`.
4. `main` stays unchanged until merged.
5. Deleting a merged branch removes only the pointer, not commits.

## Visual Explanation

![Branches diverge and merge](images/courses/c01/branch-merge.svg "Branches diverge and merge")

## Practical Implementation

Try it yourself:

```python
import subprocess, os, pathlib
env = {**os.environ, "GIT_AUTHOR_NAME": "Bharath", "GIT_AUTHOR_EMAIL": "b@ade.dev",
       "GIT_COMMITTER_NAME": "Bharath", "GIT_COMMITTER_EMAIL": "b@ade.dev"}
def git(*args):
    out = subprocess.run(["git", *args], capture_output=True, text=True, env=env)
    print("$ git", " ".join(f'"{a}"' if " " in a else a for a in args))
    if (out.stdout + out.stderr).strip(): print((out.stdout + out.stderr).strip())
pathlib.Path("demo").mkdir(exist_ok=True); os.chdir("demo")
subprocess.run(["git", "init", "-q", "-b", "main"])

pathlib.Path("app.txt").write_text("base\n"); git("add", "."); git("commit", "-q", "-m", "Base")
git("switch", "-q", "-c", "feature/daily-quote")
pathlib.Path("quote.txt").write_text("Keep Going... Keep Learning...\n")
git("add", "."); git("commit", "-q", "-m", "Add daily quote")
git("branch", "--list")
git("switch", "-q", "main")
print("quote.txt on main?", pathlib.Path("quote.txt").exists())
git("log", "--all", "--format=%s (%D)")
```

## Expected Output

```output
$ git add .
$ git commit -q -m Base
$ git switch -q -c feature/daily-quote
$ git add .
$ git commit -q -m "Add daily quote"
$ git branch --list
* feature/daily-quote
  main
$ git switch -q main
quote.txt on main? False
$ git log --all "--format=%s (%D)"
Add daily quote (feature/daily-quote)
Base (HEAD -> main)
```

## Comparisons

| GitHub Flow / trunk-based | GitFlow |
|---|---|
| main + short feature branches | main, develop, feature, release, hotfix |
| Frequent small merges | Scheduled releases |
| Continuous deployment | Versioned releases |

## Common Mistakes

- Long-lived branches that drift and cause painful merges.
- Working directly on main.
- Unclear names like `test1` — use `feature/…`, `bugfix/…`.

## Interview Questions

### Q: What is a branch in Git?
> level: Basic | type: Definition | exp: Fresher

A movable pointer to a commit representing an independent line of development; new commits advance it without affecting other branches.

### Q: Why use feature branches?
> level: Basic | type: Conceptual | exp: Fresher

They isolate work in progress, enable code review through pull requests and CI checks, and keep main stable and deployable.

### Q: Explain a branching strategy you would use for a data platform.
> level: Intermediate | type: Architecture | exp: 1–2 years

Trunk-based/GitHub Flow: short-lived feature branches from main, PRs with review and automated tests, merge to main triggers deployment to dev/test, and approved releases (tags or release pipeline stages) deploy to prod; hotfixes branch from main.

## Practice

1. Create `bugfix/null-city`, commit, and list branches.
2. Draw your team's branching strategy.

## Summary

- Branch = **pointer to a line of commits**.
- Feature branches + PRs keep main stable.
- Keep branches short-lived.
