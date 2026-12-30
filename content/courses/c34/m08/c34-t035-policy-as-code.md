---
id: c34-t035
title: "Policy as code"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, policy-as-code]
objectives:
  - "Explain Policy as code in an interview."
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

**Policy as code**

## Short Interview Definition

Policy as code encodes deployment and security rules as testable policies evaluated automatically.

## Technical Definition

OPA/Rego, Azure Policy or Kubernetes admission policies reject noncompliant configs such as privileged Pods or unapproved regions.

## Detailed Explanation

**Meaning:** Policy as code encodes deployment and security rules as testable policies evaluated automatically.

**Execution details:** OPA/Rego, Azure Policy or Kubernetes admission policies reject noncompliant configs such as privileged Pods or unapproved regions.

**Production example:** Deny containers running as root and Azure resources without required tags.

**Risk:** Policies enforced only in documentation and not in CI/admission.

## Simple Explanation

Policy as code encodes deployment and security rules as testable policies evaluated automatically. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Deny containers running as root and Azure resources without required tags. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. OPA/Rego, Azure Policy or Kubernetes admission policies reject noncompliant configs such as privileged Pods or unapproved regions.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

This diagram shows how **Policy as code** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Deny containers running as root and Azure resources without required tags.

## Platform Syntax Reference

```text
Policy: deny privileged=true, runAsUser=0, and missing costCenter tag
```

**Reference only:** Adapt workflow permissions, versions, secrets and environment names.

## Common Mistakes

- Policies enforced only in documentation and not in CI/admission.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Policies enforced only in documentation and not in CI/admission.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Policy as code?
> level: Basic | type: Definition

Policy as code encodes deployment and security rules as testable policies evaluated automatically.

### Q: How does it work?
> level: Intermediate | type: Definition

OPA/Rego, Azure Policy or Kubernetes admission policies reject noncompliant configs such as privileged Pods or unapproved regions.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Deny containers running as root and Azure resources without required tags. **Risk:** Policies enforced only in documentation and not in CI/admission.

## Check Your Understanding

<details>
<summary>What is a key risk for policy as code?</summary>

**Answer:** Policies enforced only in documentation and not in CI/admission.

</details>

## Practice

1. Write policy tests for allowed and denied manifests.
2. Define a test, approval and rollback for this change.

## Summary

- Policy as code encodes deployment and security rules as testable policies evaluated automatically.
- OPA/Rego, Azure Policy or Kubernetes admission policies reject noncompliant configs such as privileged Pods or unapproved regions.
- **Avoid:** Policies enforced only in documentation and not in CI/admission.
