---
id: c27-t027
title: "Encryption at rest and in transit"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, encryption-at-rest-and-in-transit]
objectives:
  - "Explain Encryption at rest and in transit in an interview."
  - "Apply it in a governed production data platform."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 27 review draft.
---
## Interview Question

**Encryption at rest and in transit**

## Short Interview Definition

Encryption at rest protects stored bytes; encryption in transit protects network communication.

## Technical Definition

Storage encryption uses managed or customer-managed keys; TLS protects client/server channels; key permissions and certificate validation matter.

## Detailed Explanation

Encryption at rest protects stored bytes; encryption in transit protects network communication.

**How it works:** Storage encryption uses managed or customer-managed keys; TLS protects client/server channels; key permissions and certificate validation matter.

**Example:** Require TLS for SQL connections and encryption for ADLS objects.

## Simple Explanation

The core idea of encryption at rest and in transit is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Require TLS for SQL connections and encryption for ADLS objects.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Storage encryption uses managed or customer-managed keys; TLS protects client/server channels; key permissions and certificate validation matter.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

This diagram shows how **Encryption at rest and in transit** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  APP["client"] -->|"TLS 1.2+ in transit"| SVC["service"]
  SVC --> DISK[("storage encrypted at rest<br/>AES-256")]
  KV["Key Vault: customer-managed key"] -.-> DISK
```

## Real-World Example

Require TLS for SQL connections and encryption for ADLS objects.

## Platform Syntax Reference

```text
In transit: TLS 1.2+ where supported; at rest: storage encryption with managed or customer-managed keys.
```

**Not executed:** Reference only; adapt to your environment and permissions.

## Common Mistakes

- Disabling certificate validation or assuming TLS controls who can query data.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Disabling certificate validation or assuming TLS controls who can query data. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Encryption at rest and in transit?
> level: Basic | type: Definition

Encryption at rest protects stored bytes; encryption in transit protects network communication.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Storage encryption uses managed or customer-managed keys; TLS protects client/server channels; key permissions and certificate validation matter.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Require TLS for SQL connections and encryption for ADLS objects. Watch for: Disabling certificate validation or assuming TLS controls who can query data.

## Check Your Understanding

<details>
<summary>What is a key risk in encryption at rest and in transit?</summary>

**Answer:** Disabling certificate validation or assuming TLS controls who can query data.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for encryption at rest and in transit.
2. Design a validation or access test for: Require TLS for SQL connections and encryption for ADLS objects.

## Summary

- Encryption at rest protects stored bytes; encryption in transit protects network communication.
- Storage encryption uses managed or customer-managed keys; TLS protects client/server channels; key permissions and certificate validation matter.
- **Avoid:** Disabling certificate validation or assuming TLS controls who can query data.
