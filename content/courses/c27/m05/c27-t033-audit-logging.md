---
id: c27-t033
title: "Audit logging"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, audit-logging]
objectives:
  - "Explain Audit logging in an interview."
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

**Audit logging**

## Short Interview Definition

Audit logging records who accessed or changed data, when, from where and what action occurred.

## Technical Definition

Collect platform audit logs, query history and access events in tamper-resistant storage with retention, monitoring and least privilege.

## Detailed Explanation

Audit logging records who accessed or changed data, when, from where and what action occurred.

**How it works:** Collect platform audit logs, query history and access events in tamper-resistant storage with retention, monitoring and least privilege.

**Example:** Investigate an unexpected export of a sensitive table using identity and query logs.

## Simple Explanation

The core idea of audit logging is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Investigate an unexpected export of a sensitive table using identity and query logs.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Collect platform audit logs, query history and access events in tamper-resistant storage with retention, monitoring and least privilege.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

Concept map for **Audit logging**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Quality, Governance & Security<br/>module: Privacy & Compliance"] --> T(["Audit logging"])
  T --> D["What it is<br/>Collect platform audit logs, query<br/>history and access events in<br/>tamper-resistant storage with<br/>retention, monitoring and ..."]
  T --> W["Why it matters<br/>Investigate an unexpected export<br/>of a sensitive table using<br/>identity and query logs."]
  D --> E["Real example<br/>Investigate an unexpected export<br/>of a sensitive table using<br/>identity and query logs."]
  D --> M["Watch out<br/>Logging secrets or PII in<br/>plaintext, or letting admins erase<br/>their own audit trail."]
```

## Real-World Example

Investigate an unexpected export of a sensitive table using identity and query logs.

## Platform Syntax Reference

```text
Audit event: timestamp | principal | action | asset | outcome | correlation_id
```

**Not executed:** Reference only; adapt to your environment and permissions.

## Common Mistakes

- Logging secrets or PII in plaintext, or letting admins erase their own audit trail.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Logging secrets or PII in plaintext, or letting admins erase their own audit trail. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Audit logging?
> level: Basic | type: Definition

Audit logging records who accessed or changed data, when, from where and what action occurred.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Collect platform audit logs, query history and access events in tamper-resistant storage with retention, monitoring and least privilege.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Investigate an unexpected export of a sensitive table using identity and query logs. Watch for: Logging secrets or PII in plaintext, or letting admins erase their own audit trail.

## Check Your Understanding

<details>
<summary>What is a key risk in audit logging?</summary>

**Answer:** Logging secrets or PII in plaintext, or letting admins erase their own audit trail.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for audit logging.
2. Design a validation or access test for: Investigate an unexpected export of a sensitive table using identity and query logs.

## Summary

- Audit logging records who accessed or changed data, when, from where and what action occurred.
- Collect platform audit logs, query history and access events in tamper-resistant storage with retention, monitoring and least privilege.
- **Avoid:** Logging secrets or PII in plaintext, or letting admins erase their own audit trail.
