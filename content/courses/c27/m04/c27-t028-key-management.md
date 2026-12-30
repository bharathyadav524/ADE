---
id: c27-t028
title: "Key management"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, key-management]
objectives:
  - "Explain Key management in an interview."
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

**Key management**

## Short Interview Definition

Key management governs cryptographic key creation, storage, rotation, access and retirement.

## Technical Definition

Use Azure Key Vault or Managed HSM where appropriate; define key versions, rotation schedules, backup/recovery and separation of duties.

## Detailed Explanation

Key management governs cryptographic key creation, storage, rotation, access and retirement.

**How it works:** Use Azure Key Vault or Managed HSM where appropriate; define key versions, rotation schedules, backup/recovery and separation of duties.

**Example:** Rotate a customer-managed storage encryption key without exposing key material to notebooks.

## Simple Explanation

The core idea of key management is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Rotate a customer-managed storage encryption key without exposing key material to notebooks.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Use Azure Key Vault or Managed HSM where appropriate; define key versions, rotation schedules, backup/recovery and separation of duties.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

Concept map for **Key management**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Quality, Governance & Security<br/>module: Data Security"] --> T(["Key management"])
  T --> D["What it is<br/>Use Azure Key Vault or Managed HSM<br/>where appropriate, define key<br/>versions, rotation schedules,<br/>backup/recovery and ..."]
  T --> W["Why it matters<br/>Rotate a customer-managed storage<br/>encryption key without exposing<br/>key material to notebooks."]
  D --> E["Real example<br/>Rotate a customer-managed storage<br/>encryption key without exposing<br/>key material to notebooks."]
  D --> M["Watch out<br/>Deleting a key still needed to<br/>decrypt retained backups."]
```

## Real-World Example

Rotate a customer-managed storage encryption key without exposing key material to notebooks.

## Common Mistakes

- Deleting a key still needed to decrypt retained backups.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Deleting a key still needed to decrypt retained backups. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Key management?
> level: Basic | type: Definition

Key management governs cryptographic key creation, storage, rotation, access and retirement.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Use Azure Key Vault or Managed HSM where appropriate; define key versions, rotation schedules, backup/recovery and separation of duties.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Rotate a customer-managed storage encryption key without exposing key material to notebooks. Watch for: Deleting a key still needed to decrypt retained backups.

## Check Your Understanding

<details>
<summary>What is a key risk in key management?</summary>

**Answer:** Deleting a key still needed to decrypt retained backups.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for key management.
2. Design a validation or access test for: Rotate a customer-managed storage encryption key without exposing key material to notebooks.

## Summary

- Key management governs cryptographic key creation, storage, rotation, access and retirement.
- Use Azure Key Vault or Managed HSM where appropriate; define key versions, rotation schedules, backup/recovery and separation of duties.
- **Avoid:** Deleting a key still needed to decrypt retained backups.
