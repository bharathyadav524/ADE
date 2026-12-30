---
id: c25-t018
title: "Repos/Git folders"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-databricks, repos-git-folders]
objectives:
  - "Explain Repos/Git folders in an interview."
  - "Describe the implementation and operational risks."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Initial topic-specific review draft.
---

## Interview Question

**Repos/Git folders**

## Short Interview Definition

Git folders (formerly Repos) connect workspace development folders to Git repositories.

## Technical Definition

Developers pull, branch, commit and sync; production deployments should use automation rather than manual workspace edits.

## Detailed Explanation

Git folders (formerly Repos) connect workspace development folders to Git repositories. Developers pull, branch, commit and sync; production deployments should use automation rather than manual workspace edits. In an enterprise implementation, define the owner, permissions, configuration and measurable success criteria before production rollout.

## Simple Explanation

Think of this as one part of a data platform workflow: repos/git folders leads to configure / authorize, then execute / evaluate, and finally observe / verify. Each step has a separate responsibility.

## Why It Matters

Review PySpark code through pull requests before deploying a job. Understanding repos/git folders helps you choose the right implementation and avoid avoidable production failures.

## How It Works Internally

1. Establish the required identity, input and configuration for repos/git folders.
2. Developers pull, branch, commit and sync; production deployments should use automation rather than manual workspace edits.
3. Run or query the configured resource and inspect outputs, metrics or permissions.
4. Handle retries, failures and audit evidence before promoting to production.

## Visual Explanation

Concept map for **Repos/Git folders**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Databricks<br/>module: Notebooks & Development"] --> T(["Repos/Git folders"])
  T --> D["What it is<br/>Developers pull, branch, commit<br/>and sync, production deployments<br/>should use automation rather than<br/>manual workspace ..."]
  T --> W["Why it matters<br/>Review PySpark code through pull<br/>requests before deploying a job."]
  D --> E["Real example<br/>Review PySpark code through pull<br/>requests before deploying a job."]
  D --> M["Watch out<br/>Editing production notebooks<br/>manually and losing source<br/>control."]
```

## Real-World Example

Review PySpark code through pull requests before deploying a job.

## Common Mistakes

- Editing production notebooks manually and losing source control.
- Skipping a representative test with production-like data and permissions.

## Troubleshooting

If repos/git folders behaves unexpectedly, check the exact exception and affected run, verify identities and configuration, then compare the observed output with the expected result. Specifically watch for: editing production notebooks manually and losing source control.

## Interview Questions

### Q: Repos/Git folders?
> level: Basic | type: Definition

Git folders (formerly Repos) connect workspace development folders to Git repositories.

### Q: What happens internally?
> level: Intermediate | type: Definition

Developers pull, branch, commit and sync; production deployments should use automation rather than manual workspace edits.

### Q: Describe a production use case and a risk.
> level: Advanced | type: Scenario-based

Use case: Review PySpark code through pull requests before deploying a job. Risk: Editing production notebooks manually and losing source control.

## Check Your Understanding

<details>
<summary>What is the key production risk for repos/git folders?</summary>

**Answer:** Editing production notebooks manually and losing source control.

</details>

## Practice

1. Sketch the data or control flow for repos/git folders.
2. Explain how you would test this scenario: Review PySpark code through pull requests before deploying a job.

## Summary

- Git folders (formerly Repos) connect workspace development folders to Git repositories.
- Developers pull, branch, commit and sync; production deployments should use automation rather than manual workspace edits.
- Avoid: Editing production notebooks manually and losing source control.
