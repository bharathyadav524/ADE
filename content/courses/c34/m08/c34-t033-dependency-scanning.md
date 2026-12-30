---
id: c34-t033
title: "Dependency scanning"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, dependency-scanning]
objectives:
  - "Explain Dependency scanning in an interview."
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

**Dependency scanning**

## Short Interview Definition

Dependency scanning identifies vulnerable or outdated packages from lockfiles and software bills of materials.

## Technical Definition

Tools compare package versions against vulnerability advisories, then prioritize exploitable risks and update/test dependencies.

## Detailed Explanation

**Meaning:** Dependency scanning identifies vulnerable or outdated packages from lockfiles and software bills of materials.

**Execution details:** Tools compare package versions against vulnerability advisories, then prioritize exploitable risks and update/test dependencies.

**Production example:** Find a vulnerable FastAPI transitive dependency in requirements lockfile.

**Risk:** Blindly upgrading major versions without regression testing.

## Simple Explanation

Dependency scanning identifies vulnerable or outdated packages from lockfiles and software bills of materials. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Find a vulnerable FastAPI transitive dependency in requirements lockfile. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Tools compare package versions against vulnerability advisories, then prioritize exploitable risks and update/test dependencies.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

This diagram shows how **Dependency scanning** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Find a vulnerable FastAPI transitive dependency in requirements lockfile.

## Common Mistakes

- Blindly upgrading major versions without regression testing.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Blindly upgrading major versions without regression testing.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Dependency scanning?
> level: Basic | type: Definition

Dependency scanning identifies vulnerable or outdated packages from lockfiles and software bills of materials.

### Q: How does it work?
> level: Intermediate | type: Definition

Tools compare package versions against vulnerability advisories, then prioritize exploitable risks and update/test dependencies.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Find a vulnerable FastAPI transitive dependency in requirements lockfile. **Risk:** Blindly upgrading major versions without regression testing.

## Check Your Understanding

<details>
<summary>What is a key risk for dependency scanning?</summary>

**Answer:** Blindly upgrading major versions without regression testing.

</details>

## Practice

1. Generate SBOM and triage one high-severity finding.
2. Define a test, approval and rollback for this change.

## Summary

- Dependency scanning identifies vulnerable or outdated packages from lockfiles and software bills of materials.
- Tools compare package versions against vulnerability advisories, then prioritize exploitable risks and update/test dependencies.
- **Avoid:** Blindly upgrading major versions without regression testing.
