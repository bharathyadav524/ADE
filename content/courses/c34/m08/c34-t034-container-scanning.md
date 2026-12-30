---
id: c34-t034
title: "Container scanning"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, container-scanning]
objectives:
  - "Explain Container scanning in an interview."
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

**Container scanning**

## Short Interview Definition

Container scanning inspects image layers and packages for known vulnerabilities and configuration risks.

## Technical Definition

Scan built image before registry push; pin base digests, rebuild for patches and optionally sign/attest artifacts.

## Detailed Explanation

**Meaning:** Container scanning inspects image layers and packages for known vulnerabilities and configuration risks.

**Execution details:** Scan built image before registry push; pin base digests, rebuild for patches and optionally sign/attest artifacts.

**Production example:** Block image promotion with a critical CVE in a base library.

**Risk:** Assuming a clean scan guarantees runtime security.

## Simple Explanation

Container scanning inspects image layers and packages for known vulnerabilities and configuration risks. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Block image promotion with a critical CVE in a base library. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Scan built image before registry push; pin base digests, rebuild for patches and optionally sign/attest artifacts.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

This diagram shows how **Container scanning** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Block image promotion with a critical CVE in a base library.

## Common Mistakes

- Assuming a clean scan guarantees runtime security.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Assuming a clean scan guarantees runtime security.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Container scanning?
> level: Basic | type: Definition

Container scanning inspects image layers and packages for known vulnerabilities and configuration risks.

### Q: How does it work?
> level: Intermediate | type: Definition

Scan built image before registry push; pin base digests, rebuild for patches and optionally sign/attest artifacts.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Block image promotion with a critical CVE in a base library. **Risk:** Assuming a clean scan guarantees runtime security.

## Check Your Understanding

<details>
<summary>What is a key risk for container scanning?</summary>

**Answer:** Assuming a clean scan guarantees runtime security.

</details>

## Practice

1. Add scan and image signing gates to release pipeline.
2. Define a test, approval and rollback for this change.

## Summary

- Container scanning inspects image layers and packages for known vulnerabilities and configuration risks.
- Scan built image before registry push; pin base digests, rebuild for patches and optionally sign/attest artifacts.
- **Avoid:** Assuming a clean scan guarantees runtime security.
