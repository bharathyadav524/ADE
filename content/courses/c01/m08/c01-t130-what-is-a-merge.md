---
id: c01-t130
title: "What is a Merge?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [software-engineering, git, merge]
objectives:
  - "Define merging."
  - "Distinguish fast-forward and three-way merges."
  - "Resolve a merge conflict."
prerequisites: [c01-t129]
related: [c01-t131]
glossary:
  - term: "Merge"
    definition: "Combining the changes from one branch into another."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Merge?**

## Technical Definition

A **merge** combines the changes of one branch into another. If the target has no new commits, Git does a **fast-forward** (just moves the pointer). Otherwise it does a **three-way merge** using the **common ancestor**, creating a **merge commit** with two parents. If both branches changed the same lines, Git reports a **merge conflict** that a person resolves by editing the file and committing. Alternatives: **rebase** (replays commits on top) and **squash merge** (one combined commit).

## Simple Explanation

Two people edited copies of the same document. Merging combines both sets of edits; if both changed the same sentence, someone must decide which version to keep (conflict).

## Why It Matters

Every pull request ends in a merge. Conflicts happen often in shared files like ADF JSON or config files; knowing how to resolve them calmly is a daily skill and an interview question.

## How It Works Internally

1. Git finds the common ancestor of both branches.
2. It compares each side's changes against the ancestor.
3. Non-overlapping changes are combined automatically.
4. Overlapping changes are marked with `<<<<<<<`, `=======`, `>>>>>>>`.
5. After resolving, `git add` and `git commit` finish the merge.

## Visual Explanation

![Merge commit joins two lines](images/courses/c01/branch-merge.svg "Merge commit joins two lines")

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

pathlib.Path("config.txt").write_text("retries=3\n"); git("add", "."); git("commit", "-q", "-m", "Base config")
git("switch", "-q", "-c", "feature")
pathlib.Path("config.txt").write_text("retries=5\n"); git("commit", "-q", "-am", "Feature: 5 retries")
git("switch", "-q", "main")
pathlib.Path("config.txt").write_text("retries=4\n"); git("commit", "-q", "-am", "Main: 4 retries")
git("merge", "feature")
print(pathlib.Path("config.txt").read_text())
pathlib.Path("config.txt").write_text("retries=5\n")          # decide the final value
git("add", "config.txt"); git("commit", "-q", "-m", "Merge feature: use 5 retries")
git("log", "--format=%s", "-1")
```

## Expected Output

```output
$ git add .
$ git commit -q -m "Base config"
$ git switch -q -c feature
$ git commit -q -am "Feature: 5 retries"
$ git switch -q main
$ git commit -q -am "Main: 4 retries"
$ git merge feature
Auto-merging config.txt
CONFLICT (content): Merge conflict in config.txt
Automatic merge failed; fix conflicts and then commit the result.
<<<<<<< HEAD
retries=4
=======
retries=5
>>>>>>> feature

$ git add config.txt
$ git commit -q -m "Merge feature: use 5 retries"
$ git log --format=%s -1
Merge feature: use 5 retries
```

## Comparisons

| Merge | Rebase | Squash merge |
|---|---|---|
| Keeps both histories + merge commit | Replays commits on new base | Combines PR into one commit |
| Non-destructive | Rewrites branch history | Clean main history |
| Safe on shared branches | Use on local/private branches | Loses individual commits |

## Common Mistakes

- Committing files that still contain conflict markers.
- Choosing "accept all mine" without understanding the other change.
- Rebasing a branch others are using.

## Interview Questions

### Q: What is a merge in Git?
> level: Basic | type: Definition | exp: Fresher

Combining changes from one branch into another, either by fast-forwarding the pointer or creating a merge commit from a three-way merge.

### Q: What is a merge conflict and how do you resolve it?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

It occurs when both branches changed the same lines (or one deleted a file the other changed). Open the file, choose/combine the content between the conflict markers, remove the markers, test, then `git add` and `git commit`.

### Q: What is the difference between merge and rebase?
> level: Intermediate | type: Comparison | exp: 1–2 years

Merge combines histories with a merge commit and keeps true history. Rebase moves your commits onto the tip of another branch, producing linear history but rewriting commit IDs — use it only on branches not shared with others.

## Practice

1. Create a conflict on two different lines and see that Git merges automatically.
2. Try `git merge --abort` during a conflict.

## Summary

- Merge = **combine branches**.
- Fast-forward vs three-way; conflicts need human decisions.
- Merge for shared, rebase for private branches.
