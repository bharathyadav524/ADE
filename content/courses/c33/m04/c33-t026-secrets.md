---
id: c33-t026
title: "Secrets"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, secrets]
objectives:
  - "Explain Secrets in an interview."
  - "Deploy and operate the workload safely."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 33 review draft.
---
## Interview Question

**Secrets**

## Short Interview Definition

Kubernetes Secrets store sensitive values as API objects, but base64 encoding is not encryption.

## Technical Definition

Enable etcd encryption, RBAC and external secret integrations; mount only required secrets into Pods.

## Detailed Explanation

**Meaning:** Kubernetes Secrets store sensitive values as API objects, but base64 encoding is not encryption.

**What happens internally:** Enable etcd encryption, RBAC and external secret integrations; mount only required secrets into Pods.

**When to use it:** Provide a database password from Key Vault via supported CSI integration.

**Risk:** Committing Secret YAML with plaintext/base64 credentials to Git.

## Simple Explanation

Kubernetes Secrets store sensitive values as API objects, but base64 encoding is not encryption. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Provide a database password from Key Vault via supported CSI integration. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. Enable etcd encryption, RBAC and external secret integrations; mount only required secrets into Pods.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **Secrets** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  CM["ConfigMap: LOG_LEVEL=info"] --> POD["pod"]
  SEC["Secret: DB_PASSWORD (base64, use Key Vault CSI)"] --> POD
  POD --> ENV["available as env vars / mounted files"]
```

## Real-World Example

Provide a database password from Key Vault via supported CSI integration.

## Common Mistakes

- Committing Secret YAML with plaintext/base64 credentials to Git.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Committing Secret YAML with plaintext/base64 credentials to Git.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Secrets?
> level: Basic | type: Definition

Kubernetes Secrets store sensitive values as API objects, but base64 encoding is not encryption.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Enable etcd encryption, RBAC and external secret integrations; mount only required secrets into Pods.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Provide a database password from Key Vault via supported CSI integration. **Risk:** Committing Secret YAML with plaintext/base64 credentials to Git.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with secrets?</summary>

**Answer:** Committing Secret YAML with plaintext/base64 credentials to Git.

</details>

## Practice

1. Compare Secret, Key Vault and workload identity approaches.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- Kubernetes Secrets store sensitive values as API objects, but base64 encoding is not encryption.
- Enable etcd encryption, RBAC and external secret integrations; mount only required secrets into Pods.
- **Avoid:** Committing Secret YAML with plaintext/base64 credentials to Git.
