---
id: c24-t082
title: "Azure Key Vault integration"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, azure-key-vault-integration]
objectives:
  - "'Azure Key Vault integration' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t081]
related: [c24-t081, c24-t009]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Azure Key Vault integration**

## Short Interview Definition

Key Vault integration lets linked services read passwords and keys from Azure Key Vault at runtime instead of storing them in ADF.

## Technical Definition

Create a Key Vault linked service (auth via factory MI); grant Key Vault Secrets User (RBAC) or Get/List access policy. In linked services choose 'Azure Key Vault' for secrets with secretName (and optional version). Web activity can also read secrets via Key Vault REST with MI (secureOutput).

## Detailed Explanation

Rotate secrets in Key Vault without redeploying ADF (use latest version).

## Simple Explanation

A bank locker that the factory can open with its ID badge.

## Why It Matters

Standard security answer.

## How It Works Internally

1. Create Key Vault linked service.
2. Grant MI access.
3. Reference secrets in linked services.
4. Rotate in Key Vault.

## Visual Explanation

This diagram shows how **Azure Key Vault integration** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  APP["app / pipeline"] -->|"managed identity token"| KV["Azure Key Vault"]
  KV --> S["secrets: DB password"]
  KV --> K["keys: encryption"]
  KV --> C["certificates"]
  KV --> AUD["access audit log"]
```

## Real-World Example

SQL password rotated monthly with no ADF change.

## Common Mistakes

- Pinning secret version.
- Missing access for MI.

## Troubleshooting

'Failed to get secret' → access policy/RBAC, firewall on Key Vault, secret name.

## Interview Questions

### Q: How does ADF use Key Vault?
> level: Basic | type: Definition

Linked services reference secrets via a Key Vault linked service.

### Q: Rotate password without deployment?
> level: Intermediate | type: Scenario-based

Update secret; don't pin version.

### Q: Secret fetch fails?
> level: Intermediate | type: Troubleshooting

Check MI permissions and KV firewall.

## Check Your Understanding

<details>
<summary>Which identity reads secrets?</summary>

**Answer:** The factory managed identity.

</details>

## Practice

1. Move a SQL password to Key Vault.

## Summary

- Secrets in Key Vault.
- MI access.
- Easy rotation.
