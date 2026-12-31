---
id: c01-t125
title: "What is Git?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [software-engineering, git]
objectives:
  - "Define Git and its core model."
  - "Use the essential commands."
  - "Understand snapshots and the .git folder."
prerequisites: [c01-t124]
related: [c01-t126]
glossary:
  - term: "Git"
    definition: "A free, distributed version control system that stores project history as snapshots in a local repository."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Git?**

## Technical Definition

**Git** is a free, open-source **distributed version control system** created by Linus Torvalds in 2005. It stores history as **snapshots** (commits) identified by **SHA hashes**, keeps the full history in a local `.git` folder, and moves changes through three areas: **working directory → staging area (index) → repository**, with **remotes** (GitHub, Azure Repos) for sharing. Core commands: `init`, `clone`, `status`, `add`, `commit`, `log`, `branch`, `switch`, `merge`, `pull`, `push`.

## Simple Explanation

Git takes photographs of your project whenever you say "commit". You can go back to any photograph, start a parallel album (branch), and share albums with your team.

## Why It Matters

Git is a must-have skill: the ADE portal itself is deployed by pushing to GitHub. Data engineers use Git for notebooks (Databricks Repos), ADF, SQL projects and IaC.

## How It Works Internally

1. `git init`/`clone` creates the `.git` database.
2. `git add` copies file content into the staging area as **blobs**.
3. `git commit` writes a **tree** (folder snapshot) and a **commit** object pointing to it and its parent.
4. Branches are just movable pointers to commits; `HEAD` points to the current branch.
5. `push`/`pull` exchange commits with a remote.

## Visual Explanation

![Git's three areas plus remote](images/courses/c01/git-areas.svg "Git's three areas plus remote")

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

pathlib.Path("README.md").write_text("# ADE\n")
git("status", "--short")
git("add", "README.md")
git("status", "--short")
git("commit", "-q", "-m", "Initial commit")
git("log", "--format=%s by %an")
git("cat-file", "-t", "HEAD")
git("ls-tree", "--name-only", "HEAD")
```

## Expected Output

```output
$ git status --short
?? README.md
$ git add README.md
$ git status --short
A  README.md
$ git commit -q -m "Initial commit"
$ git log "--format=%s by %an"
Initial commit by Bharath
$ git cat-file -t HEAD
commit
$ git ls-tree --name-only HEAD
README.md
```

`??` means untracked, `A` means staged as added. After committing, `HEAD` is a commit object whose tree contains README.md.

## Comparisons

| Command | Does |
|---|---|
| `git clone <url>` | Copy a remote repo |
| `git status` | Show changes |
| `git add <file>` | Stage changes |
| `git commit -m "msg"` | Save snapshot |
| `git pull` | Fetch + merge remote changes |
| `git push` | Upload commits |

## Common Mistakes

- Running git commands outside a repository ("not a git repository") — `cd` into the repo or `git init`/`clone` first.
- `git add .` adding secrets or build output — use `.gitignore`.
- Rewriting shared history with force push.

## Interview Questions

### Q: What is Git?
> level: Basic | type: Definition | exp: Fresher

A distributed version control system that stores project history as snapshots (commits) in a local repository and syncs with remotes like GitHub.

### Q: Explain the working directory, staging area and repository.
> level: Intermediate | type: Internal working | exp: 1–2 years

The working directory holds your edited files; `git add` puts selected changes in the staging area (index); `git commit` saves the staged snapshot permanently in the repository history.

### Q: What is the difference between git fetch and git pull?
> level: Intermediate | type: Comparison | exp: 1–2 years

`git fetch` downloads new commits from the remote without changing your branch. `git pull` is fetch plus merge (or rebase) into your current branch.

## Practice

1. Initialize a repo, add a `.gitignore`, and commit.
2. Run `git log --graph --oneline --all` in a real project.

## Summary

- Git = **distributed snapshots**.
- Working dir → staging → repo → remote.
- Know status/add/commit/pull/push cold.
