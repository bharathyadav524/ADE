---
id: c27-t030
title: "GDPR basics"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, gdpr-basics]
objectives:
  - "Explain GDPR basics in an interview."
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

**GDPR basics**

## Short Interview Definition

GDPR is the EU/EEA data protection framework governing processing of personal data, with principles, rights and accountability duties.

## Technical Definition

Identify lawful basis, purpose, minimization, retention, security, data-subject rights and cross-border transfer requirements; legal applicability is context-specific.

## Detailed Explanation

GDPR is the EU/EEA data protection framework governing processing of personal data, with principles, rights and accountability duties.

**How it works:** Identify lawful basis, purpose, minimization, retention, security, data-subject rights and cross-border transfer requirements; legal applicability is context-specific.

**Example:** Design deletion and export workflows for EU customer data handled by a global platform.

## Simple Explanation

The core idea of gdpr basics is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Design deletion and export workflows for EU customer data handled by a global platform.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Identify lawful basis, purpose, minimization, retention, security, data-subject rights and cross-border transfer requirements; legal applicability is context-specific.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

This diagram shows how **GDPR basics** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  RAW["raw record: name, email, phone"] --> CLS["classify PII"]
  CLS --> T["tokenize / hash identifiers"]
  T --> AN[("analytics data without direct identity")]
  RET["retention rule: delete after N years"] -.-> AN
```

## Real-World Example

Design deletion and export workflows for EU customer data handled by a global platform.

## Common Mistakes

- Treating consent as the only possible lawful basis or promising automatic compliance from a tool.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Treating consent as the only possible lawful basis or promising automatic compliance from a tool. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: GDPR basics?
> level: Basic | type: Definition

GDPR is the EU/EEA data protection framework governing processing of personal data, with principles, rights and accountability duties.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Identify lawful basis, purpose, minimization, retention, security, data-subject rights and cross-border transfer requirements; legal applicability is context-specific.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Design deletion and export workflows for EU customer data handled by a global platform. Watch for: Treating consent as the only possible lawful basis or promising automatic compliance from a tool.

## Check Your Understanding

<details>
<summary>What is a key risk in gdpr basics?</summary>

**Answer:** Treating consent as the only possible lawful basis or promising automatic compliance from a tool.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for gdpr basics.
2. Design a validation or access test for: Design deletion and export workflows for EU customer data handled by a global platform.

## Summary

- GDPR is the EU/EEA data protection framework governing processing of personal data, with principles, rights and accountability duties.
- Identify lawful basis, purpose, minimization, retention, security, data-subject rights and cross-border transfer requirements; legal applicability is context-specific.
- **Avoid:** Treating consent as the only possible lawful basis or promising automatic compliance from a tool.
