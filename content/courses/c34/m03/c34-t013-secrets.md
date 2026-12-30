---
id: c34-t013
title: "Secrets"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, secrets]
objectives:
  - "Explain Secrets in an interview."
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

**Secrets**

## Short Interview Definition

GitHub Actions secrets hold sensitive values for jobs, but OIDC federation is preferable to long-lived cloud credentials.

## Technical Definition

Secrets are injected at runtime with scope/approval controls; OIDC issues short-lived identity tokens for Azure login.

## Detailed Explanation

**Meaning:** GitHub Actions secrets hold sensitive values for jobs, but OIDC federation is preferable to long-lived cloud credentials.

**Execution details:** Secrets are injected at runtime with scope/approval controls; OIDC issues short-lived identity tokens for Azure login.

**Production example:** Use azure/login with workload identity federation instead of storing a client secret.

**Risk:** Echoing secrets or exposing them to untrusted pull requests.

## Simple Explanation

GitHub Actions secrets hold sensitive values for jobs, but OIDC federation is preferable to long-lived cloud credentials. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Use azure/login with workload identity federation instead of storing a client secret. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Secrets are injected at runtime with scope/approval controls; OIDC issues short-lived identity tokens for Azure login.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

This diagram shows how **Secrets** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  APP["app / pipeline"] -->|"managed identity token"| KV["Azure Key Vault"]
  KV --> S["secrets: DB password"]
  KV --> K["keys: encryption"]
  KV --> C["certificates"]
  KV --> AUD["access audit log"]
```

## Real-World Example

Use azure/login with workload identity federation instead of storing a client secret.

## Common Mistakes

- Echoing secrets or exposing them to untrusted pull requests.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Echoing secrets or exposing them to untrusted pull requests.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Secrets?
> level: Basic | type: Definition

GitHub Actions secrets hold sensitive values for jobs, but OIDC federation is preferable to long-lived cloud credentials.

### Q: How does it work?
> level: Intermediate | type: Definition

Secrets are injected at runtime with scope/approval controls; OIDC issues short-lived identity tokens for Azure login.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Use azure/login with workload identity federation instead of storing a client secret. **Risk:** Echoing secrets or exposing them to untrusted pull requests.

## Check Your Understanding

<details>
<summary>What is a key risk for secrets?</summary>

**Answer:** Echoing secrets or exposing them to untrusted pull requests.

</details>

## Practice

1. Set minimal permissions and environment approvals.
2. Define a test, approval and rollback for this change.

## Summary

- GitHub Actions secrets hold sensitive values for jobs, but OIDC federation is preferable to long-lived cloud credentials.
- Secrets are injected at runtime with scope/approval controls; OIDC issues short-lived identity tokens for Azure login.
- **Avoid:** Echoing secrets or exposing them to untrusted pull requests.
