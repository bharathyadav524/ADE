---
id: c24-t085
title: "Git integration"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, git-integration]
objectives:
  - "'Git integration' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t084]
related: [c24-t086, c24-t087]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Git integration**

## Short Interview Definition

Git integration stores ADF definitions as JSON in Azure DevOps Repos or GitHub, enabling versioning, branching and pull requests.

## Technical Definition

Configure in Manage → Git configuration: repo, collaboration branch (main), root folder, publish branch (adf_publish). Only the dev factory should be Git-connected; test/prod are deployed via CI/CD. Save = commit; Publish generates ARM templates (manual mode) or use automated publish with npm package.

## Detailed Explanation

Benefits: history, code review, rollback, team work without overwriting.

## Simple Explanation

A shared notebook with history of every change.

## Why It Matters

Every team uses Git; interviewers expect it.

## How It Works Internally

1. Connect dev factory to repo.
2. Work in feature branch.
3. PR to main.
4. Publish/build ARM.
5. Deploy to higher envs.

## Visual Explanation

Concept map for **Git integration**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Git & CI/CD"] --> T(["Git integration"])
  T --> D["What it is<br/>Configure in Manage → Git<br/>configuration: repo, collaboration<br/>branch (main), root folder,<br/>publish branch (adf_publish)."]
  T --> W["Why it matters<br/>Every team uses Git, interviewers<br/>expect it."]
  D --> E["Real example<br/>A bad change was reverted in 5<br/>minutes using Git history."]
  D --> M["Watch out<br/>Git on prod factory."]
```

## Real-World Example

A bad change was reverted in 5 minutes using Git history.

## Common Mistakes

- Git on prod factory.
- Editing in live mode.

## Troubleshooting

Live and Git differ → someone edited live mode; import live into repo or republish.

## Interview Questions

### Q: Why Git in ADF?
> level: Basic | type: Definition

Version control, collaboration, PR reviews, CI/CD.

### Q: Which factories connect to Git?
> level: Intermediate | type: Scenario-based

Only dev; others deployed.

### Q: What is collaboration branch?
> level: Intermediate | type: Definition

The main branch from which you publish.

## Check Your Understanding

<details>
<summary>Supported repos?</summary>

**Answer:** Azure DevOps Git and GitHub.

</details>

## Practice

1. Connect a dev factory to a repo.

## Summary

- JSON in Git.
- Dev only.
- PR + publish.
