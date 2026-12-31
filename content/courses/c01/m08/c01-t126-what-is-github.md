---
id: c01-t126
title: "What is GitHub?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [software-engineering, github]
objectives:
  - "Define GitHub and its features."
  - "Distinguish Git and GitHub."
  - "Use pull requests and Actions conceptually."
prerequisites: [c01-t125]
related: [c01-t127]
glossary:
  - term: "GitHub"
    definition: "A cloud platform that hosts Git repositories and adds collaboration features such as pull requests, issues and Actions."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is GitHub?**

## Technical Definition

**GitHub** is a cloud **hosting platform for Git repositories** (owned by Microsoft) that adds collaboration and automation: **pull requests** with code review, **issues** and projects, **GitHub Actions** for CI/CD, **GitHub Pages** for static site hosting, branch protection, security scanning (Dependabot, secret scanning) and access control. Alternatives: Azure Repos, GitLab, Bitbucket.

## Simple Explanation

Git is the tool that tracks history on your computer. GitHub is the online office where the team keeps the shared copy, discusses changes and runs automatic checks.

## Why It Matters

This ADE portal lives in the GitHub repo `bharathyadav524/ADE` and is published with **GitHub Pages**; a **GitHub Actions** workflow adds the daily quote. Data teams use GitHub Actions to test and deploy pipelines.

## How It Works Internally

1. Create or clone a repository on GitHub.
2. Push a feature branch.
3. Open a **pull request (PR)**: reviewers comment, Actions run tests.
4. After approval, merge into `main` (branch protection can require reviews/checks).
5. Actions can deploy automatically, e.g. build and publish to Pages.

## Visual Explanation

![Pull request flow on GitHub](images/courses/c01/pull-request-flow.svg "Pull request flow on GitHub")

## Practical Implementation

Try it yourself:

```python
workflow = """
name: Deploy ADE portal
on:
  push:
    branches: [main]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci
      - run: npm run validate
      - run: npm run build
"""
steps = [line.strip()[2:] for line in workflow.splitlines() if line.strip().startswith("- ")]
print("Trigger: push to main")
for i, s in enumerate(steps, 1):
    print(f"Step {i}: {s}")
```

## Expected Output

```output
Trigger: push to main
Step 1: uses: actions/checkout@v4
Step 2: uses: actions/setup-node@v4
Step 3: run: npm ci
Step 4: run: npm run validate
Step 5: run: npm run build
```

This simplified workflow shows the pattern GitHub Actions uses: an event triggers jobs whose steps check out code, install, validate and build.

## Comparisons

| Git | GitHub |
|---|---|
| Version control tool | Hosting + collaboration platform |
| Runs locally | Cloud service |
| Commits, branches, merges | PRs, issues, Actions, Pages |
| Open source | Microsoft product |

## Common Mistakes

- Pushing directly to `main` without review.
- Public repositories containing secrets — rotate any leaked key immediately.
- Forgetting to enable Pages or set the correct base path for a Vite site.

## Interview Questions

### Q: What is GitHub?
> level: Basic | type: Definition | exp: Fresher

A cloud platform for hosting Git repositories that adds pull requests, issues, Actions CI/CD, Pages hosting and security features.

### Q: What is the difference between Git and GitHub?
> level: Basic | type: Comparison | exp: Fresher

Git is the distributed version control tool that runs locally. GitHub is a hosted service built around Git for sharing repositories and collaborating.

### Q: What is a pull request?
> level: Intermediate | type: Conceptual | exp: 1–2 years

A request to merge changes from one branch into another, where teammates review the diff, discuss, and automated checks run before the merge.

## Practice

1. Open the Actions tab of your ADE repository and read the last run.
2. Enable branch protection requiring one review on a test repo.

## Summary

- GitHub = **Git hosting + collaboration + automation**.
- PRs for review; Actions for CI/CD; Pages for sites.
- Protect main; never push secrets.
