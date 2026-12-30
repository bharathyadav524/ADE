---
id: c34-t032
title: "Secret scanning"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, secret-scanning]
objectives:
  - "Explain Secret scanning in an interview."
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

**Secret scanning**

## Short Interview Definition

Secret scanning detects committed credentials, tokens and private keys before they spread.

## Technical Definition

Pre-commit and CI scanners inspect commits and PRs; leaked credentials must be revoked and rotated, not merely deleted from latest commit.

## Detailed Explanation

**Meaning:** Secret scanning detects committed credentials, tokens and private keys before they spread.

**Execution details:** Pre-commit and CI scanners inspect commits and PRs; leaked credentials must be revoked and rotated, not merely deleted from latest commit.

**Production example:** Block a PR containing an Azure Storage account key.

**Risk:** Removing the secret from HEAD but leaving it valid in Git history.

## Simple Explanation

Secret scanning detects committed credentials, tokens and private keys before they spread. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Block a PR containing an Azure Storage account key. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Pre-commit and CI scanners inspect commits and PRs; leaked credentials must be revoked and rotated, not merely deleted from latest commit.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

This diagram shows how **Secret scanning** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  C["commit"] --> SS["secret scan"]
  C --> DS["dependency / SBOM scan"]
  C --> SAST["static code analysis"]
  B["image build"] --> CS["container CVE scan"]
  SS & DS & SAST & CS --> GATE{"critical findings?"}
  GATE -->|"yes"| BLOCK["block merge"]
  GATE -->|"no"| SHIP["continue pipeline"]
```

## Real-World Example

Block a PR containing an Azure Storage account key.

## Common Mistakes

- Removing the secret from HEAD but leaving it valid in Git history.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Removing the secret from HEAD but leaving it valid in Git history.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Secret scanning?
> level: Basic | type: Definition

Secret scanning detects committed credentials, tokens and private keys before they spread.

### Q: How does it work?
> level: Intermediate | type: Definition

Pre-commit and CI scanners inspect commits and PRs; leaked credentials must be revoked and rotated, not merely deleted from latest commit.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Block a PR containing an Azure Storage account key. **Risk:** Removing the secret from HEAD but leaving it valid in Git history.

## Check Your Understanding

<details>
<summary>What is a key risk for secret scanning?</summary>

**Answer:** Removing the secret from HEAD but leaving it valid in Git history.

</details>

## Practice

1. Run a synthetic-secret scan and document rotation steps.
2. Define a test, approval and rollback for this change.

## Summary

- Secret scanning detects committed credentials, tokens and private keys before they spread.
- Pre-commit and CI scanners inspect commits and PRs; leaked credentials must be revoked and rotated, not merely deleted from latest commit.
- **Avoid:** Removing the secret from HEAD but leaving it valid in Git history.
