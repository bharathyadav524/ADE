---
id: c34-t010
title: "Tags and releases"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, tags-and-releases]
objectives:
  - "Explain Tags and releases in an interview."
  - "Build a reliable deployment workflow for AI and data."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 34 review draft.
---
## Interview Question

**Tags and releases**

## Short Interview Definition

Git tags label specific commits; releases package tested artifacts and changelogs for distribution.

## Technical Definition

Use semantic versioning where appropriate, immutable build digests and release notes tied to a commit.

## Detailed Explanation

**Meaning:** Git tags label specific commits; releases package tested artifacts and changelogs for distribution.

**Execution details:** Use semantic versioning where appropriate, immutable build digests and release notes tied to a commit.

**Production example:** Tag v1.2.0 for a deployed API and record image SHA.

**Risk:** Using mutable latest tag with no way to identify deployed code.

## Simple Explanation

Git tags label specific commits; releases package tested artifacts and changelogs for distribution. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Tag v1.2.0 for a deployed API and record image SHA. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Use semantic versioning where appropriate, immutable build digests and release notes tied to a commit.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

Concept map for **Tags and releases**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["DevOps & CI/CD for AI/Data<br/>module: Git Advanced"] --> T(["Tags and releases"])
  T --> D["What it is<br/>Use semantic versioning where<br/>appropriate, immutable build<br/>digests and release notes tied to<br/>a commit."]
  T --> W["Why it matters<br/>Tag v1.2.0 for a deployed API and<br/>record image SHA."]
  D --> E["Real example<br/>Tag v1.2.0 for a deployed API and<br/>record image SHA."]
  D --> M["Watch out<br/>Using mutable latest tag with no<br/>way to identify deployed code."]
```

## Real-World Example

Tag v1.2.0 for a deployed API and record image SHA.

## Common Mistakes

- Using mutable latest tag with no way to identify deployed code.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Using mutable latest tag with no way to identify deployed code.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Tags and releases?
> level: Basic | type: Definition

Git tags label specific commits; releases package tested artifacts and changelogs for distribution.

### Q: How does it work?
> level: Intermediate | type: Definition

Use semantic versioning where appropriate, immutable build digests and release notes tied to a commit.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Tag v1.2.0 for a deployed API and record image SHA. **Risk:** Using mutable latest tag with no way to identify deployed code.

## Check Your Understanding

<details>
<summary>What is a key risk for tags and releases?</summary>

**Answer:** Using mutable latest tag with no way to identify deployed code.

</details>

## Practice

1. Trace release version to source commit and container digest.
2. Define a test, approval and rollback for this change.

## Summary

- Git tags label specific commits; releases package tested artifacts and changelogs for distribution.
- Use semantic versioning where appropriate, immutable build digests and release notes tied to a commit.
- **Avoid:** Using mutable latest tag with no way to identify deployed code.
