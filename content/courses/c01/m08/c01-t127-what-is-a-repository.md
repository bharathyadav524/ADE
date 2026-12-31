---
id: c01-t127
title: "What is a Repository?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [software-engineering, git, repository]
objectives:
  - "Define a repository."
  - "Describe local vs remote and repo structure."
  - "Use .gitignore."
prerequisites: [c01-t126]
related: [c01-t128]
glossary:
  - term: "Repository"
    definition: "A storage location containing a project's files and their complete version history."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Repository?**

## Technical Definition

A **repository (repo)** is a storage location that contains a project's **files plus the complete history** of changes. In Git, a repo is a working folder with a hidden `.git` directory holding all commits, branches and configuration. Repos exist **locally** (your clone) and **remotely** (GitHub, Azure Repos), linked by named **remotes** like `origin`. A `.gitignore` file lists files Git should not track.

## Simple Explanation

A repo is the project's folder plus its full diary — every version of every file is remembered inside it.

## Why It Matters

Teams organize code per repo: one for the ADE portal, one for pipelines, one for infrastructure. Good repo structure (README, folders, `.gitignore`, CI config) makes onboarding and automation easy.

## How It Works Internally

1. `git init` or `git clone` creates the repo and `.git` folder.
2. `git remote add origin <url>` links it to a remote.
3. Files are tracked once added and committed.
4. `.gitignore` patterns exclude build output, secrets and caches.
5. Deleting `.git` removes the history but leaves the files.

## Visual Explanation

![Local repository and remote](images/courses/c01/git-areas.svg "Local repository and remote")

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

pathlib.Path(".gitignore").write_text("node_modules/\ndist/\n.env\n*.log\n")
for f in ["src.py", ".env", "run.log", "README.md"]:
    pathlib.Path(f).write_text("x\n")
git("status", "--short")
git("remote", "add", "origin", "https://github.com/bharathyadav524/ADE.git")
git("remote", "-v")
print("History lives in:", sorted(p.name for p in pathlib.Path(".git").iterdir() if p.name in {"HEAD", "objects", "refs", "config"}))
```

## Expected Output

```output
$ git status --short
?? .gitignore
?? README.md
?? src.py
$ git remote add origin https://github.com/bharathyadav524/ADE.git
$ git remote -v
origin	https://github.com/bharathyadav524/ADE.git (fetch)
origin	https://github.com/bharathyadav524/ADE.git (push)
History lives in: ['HEAD', 'config', 'objects', 'refs']
```

`.env` and `run.log` are not listed — `.gitignore` keeps secrets and logs out of the repo.

## Comparisons

| Local repository | Remote repository |
|---|---|
| On your computer | On GitHub / Azure Repos |
| Commit offline | Shared by the team |
| `git commit` | `git push` / `git pull` |

## Common Mistakes

- Running `git init` in the wrong folder (e.g. your user folder).
- Not adding `.gitignore` before the first commit.
- Several unrelated projects in one repo without structure.

## Interview Questions

### Q: What is a repository?
> level: Basic | type: Definition | exp: Fresher

A storage location containing a project's files and their complete version history; in Git, a folder with a `.git` directory.

### Q: What is the purpose of .gitignore?
> level: Basic | type: Conceptual | exp: Fresher

To list files and patterns Git should not track, such as build outputs, dependencies, logs and secret files like `.env`.

### Q: What does "fatal: not a git repository" mean and how do you fix it?
> level: Intermediate | type: Troubleshooting | exp: Fresher

The current folder (and its parents) has no `.git` directory. `cd` into the cloned repo, or run `git init` and `git remote add origin <url>`, or `git clone <url>` first.

## Practice

1. Create a `.gitignore` for a Python + Node project.
2. Run `git remote -v` in your ADE folder.

## Summary

- Repo = **files + full history** (`.git`).
- Local vs remote (`origin`).
- Use `.gitignore` from day one.
