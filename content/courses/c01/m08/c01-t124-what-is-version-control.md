---
id: c01-t124
title: "What is Version Control?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [software-engineering, version-control]
objectives:
  - "Define version control."
  - "Compare centralized and distributed VCS."
  - "Explain why data work needs it."
prerequisites: [c01-t123]
related: [c01-t125]
glossary:
  - term: "Version control"
    definition: "A system that records changes to files over time so you can review history, collaborate and restore earlier versions."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Version Control?**

## Technical Definition

**Version control** (source control) is a system that **records every change to files over time** — who changed what, when and why — so teams can **collaborate in parallel, review changes, and restore earlier versions**. Types: **centralized** (one central server holds history, e.g. SVN, TFVC) and **distributed** (every clone has full history, e.g. **Git**).

## Simple Explanation

Version control is "track changes" plus an unlimited undo button for a whole project, shared by the team, with notes explaining every change.

## Why It Matters

ADF pipelines, Databricks notebooks, SQL scripts, dbt models and infrastructure code are all kept in Git (Azure Repos / GitHub). It enables code review, CI/CD, rollback after a bad release, and audit of who changed a production pipeline.

## How It Works Internally

1. You change files in your working copy.
2. You record a **commit**: a snapshot with message, author and time.
3. History forms a chain (graph) of commits.
4. Branches allow parallel lines of work; merges combine them.
5. A shared remote repository synchronizes the team.

## Visual Explanation

![How changes move through version control](images/courses/c01/git-areas.svg "How changes move through version control")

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

pathlib.Path("pipeline.sql").write_text("SELECT * FROM sales;\n")
git("add", "pipeline.sql"); git("commit", "-q", "-m", "Add sales extract")
pathlib.Path("pipeline.sql").write_text("SELECT id, city, amount FROM sales;\n")
git("commit", "-q", "-am", "Select only needed columns")
git("log", "--format=%an: %s")
git("diff", "HEAD~1", "--stat")
git("show", "HEAD~1:pipeline.sql")
```

## Expected Output

```output
$ git add pipeline.sql
$ git commit -q -m "Add sales extract"
$ git commit -q -am "Select only needed columns"
$ git log "--format=%an: %s"
Bharath: Select only needed columns
Bharath: Add sales extract
$ git diff HEAD~1 --stat
pipeline.sql | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
$ git show HEAD~1:pipeline.sql
SELECT * FROM sales;
```

The history shows who changed what and why, and you can view any earlier version of a file.

## Comparisons

| Centralized (SVN, TFVC) | Distributed (Git) |
|---|---|
| History on central server | Full history in every clone |
| Need server to commit | Commit offline, push later |
| Simple model | Fast branching and merging |

## Common Mistakes

- Folders like `final_v2_really_final.sql` instead of version control.
- Huge commits mixing unrelated changes.
- Committing secrets or large data files.

## Interview Questions

### Q: What is version control?
> level: Basic | type: Definition | exp: Fresher

A system that records changes to files over time so teams can collaborate, review history and restore previous versions.

### Q: What is the difference between centralized and distributed version control?
> level: Basic | type: Comparison | exp: Fresher

Centralized keeps history on one server and needs it to commit. Distributed (Git) gives every developer the full history locally, allowing offline commits and fast branching.

### Q: How do you put Azure Data Factory under version control?
> level: Intermediate | type: Production engineering | exp: 1–2 years

Configure Git integration (Azure Repos or GitHub) on the factory: development happens in feature branches, changes are committed as JSON, pull requests merge to the collaboration branch, and publishing/CI-CD deploys ARM templates to test and prod.

## Practice

1. Make three commits and use `git log --oneline`.
2. Restore an older version of a file with `git restore --source`.

## Summary

- Version control = **history + collaboration + undo**.
- Git is distributed.
- All pipeline code belongs in Git.
