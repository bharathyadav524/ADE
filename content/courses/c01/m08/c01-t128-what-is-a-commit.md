---
id: c01-t128
title: "What is a Commit?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [software-engineering, git, commit]
objectives:
  - "Define a commit and its contents."
  - "Write good commit messages."
  - "Undo commits safely."
prerequisites: [c01-t127]
related: [c01-t129]
glossary:
  - term: "Commit"
    definition: "A saved snapshot of staged changes in a repository with an ID, author, timestamp, message and parent link."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Commit?**

## Technical Definition

A **commit** is a **snapshot of the project's staged changes** saved in the repository. Each commit has a unique **SHA-1/SHA-256 hash ID**, **author and committer**, **timestamp**, **message**, a pointer to the project **tree**, and a link to its **parent commit(s)**, forming the history chain. Commits are immutable; you "change" history by creating new commits (`git revert`) or rewriting local history (`git commit --amend`, `reset`).

## Simple Explanation

A commit is a saved game checkpoint with a note: "added login page". You can always load that checkpoint again.

## Why It Matters

Small, well-described commits make code review easy, help find which change broke a pipeline (`git log`, `git bisect`), and allow clean rollbacks in production with `git revert`.

## How It Works Internally

1. Stage changes with `git add`.
2. `git commit` writes blobs/tree and a commit object with the parent = current HEAD.
3. The branch pointer moves to the new commit.
4. The hash depends on content + metadata + parent, so any change creates a new ID.

## Visual Explanation

![Commits linked to parents](images/courses/c01/commit-chain.svg "Commits linked to parents")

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

pathlib.Path("load.py").write_text("print('v1')\n"); git("add", "."); git("commit", "-q", "-m", "Add loader")
pathlib.Path("load.py").write_text("print('v2 - bug')\n"); git("commit", "-q", "-am", "Change loader output")
git("revert", "--no-edit", "HEAD")
git("log", "--format=%s")
print("File now:", pathlib.Path("load.py").read_text().strip())
git("rev-list", "--count", "HEAD")
```

## Expected Output

```output
$ git add .
$ git commit -q -m "Add loader"
$ git commit -q -am "Change loader output"
$ git revert --no-edit HEAD
[main 382496b] Revert "Change loader output"
 Date: Thu Dec 31 05:42:04 2026 +0000
 1 file changed, 1 insertion(+), 1 deletion(-)
$ git log --format=%s
Revert "Change loader output"
Change loader output
Add loader
File now: print('v1')
$ git rev-list --count HEAD
3
```

`git revert` undid the bad change by adding a **new** commit (3 commits now) — safe on shared branches because history is not rewritten. The short hash and date in the revert line will be different on your machine.

## Comparisons

| `git revert` | `git reset` |
|---|---|
| New commit that undoes changes | Moves branch pointer back |
| Safe on shared branches | Rewrites history (local only) |
| History preserved | Commits may be discarded |

## Common Mistakes

- Messages like "update" or "fix" — explain what and why.
- One giant commit for a week of work.
- Resetting or force-pushing shared branches.

## Interview Questions

### Q: What is a commit?
> level: Basic | type: Definition | exp: Fresher

A saved snapshot of staged changes with a unique hash, author, timestamp, message and parent link, forming the project history.

### Q: What makes a good commit message?
> level: Basic | type: Conceptual | exp: Fresher

A short imperative summary (~50 chars) like "Add retry to API extract", optionally followed by a body explaining why. One logical change per commit.

### Q: How do you undo a commit that is already pushed to main?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Use `git revert <hash>` to create a new commit that reverses it, then push. Avoid `reset` + force push on shared branches because it rewrites history others depend on.

## Practice

1. Amend the last commit message with `git commit --amend`.
2. Use `git log -p -1` to see the last commit's diff.

## Summary

- Commit = **immutable snapshot + message + parent**.
- Small commits, clear messages.
- Revert on shared branches; reset only locally.
