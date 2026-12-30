---
id: c29-t027
title: "Backups"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, backups]
objectives:
  - "Explain Backups clearly in an interview."
  - "Choose the right Azure service and validate it in production."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Topic-specific course review draft.
---
## Interview Question

**Backups**

## Short Interview Definition

Azure SQL automatic backups enable point-in-time restore; long-term retention preserves selected backups for extended periods.

## Technical Definition

PITR restores to a new database within configured retention; LTR policies retain backups separately; geo-restore depends on redundancy.

## Detailed Explanation

**What it means:** Azure SQL automatic backups enable point-in-time restore; long-term retention preserves selected backups for extended periods.

**What happens under the hood:** PITR restores to a new database within configured retention; LTR policies retain backups separately; geo-restore depends on redundancy.

**When to use it:** Restore a database to 14:30 before an accidental delete.

**Design trade-off:** Treating backups as a substitute for testing restores or expecting in-place PITR.

## Simple Explanation

Think about the job the service must do. Azure SQL automatic backups enable point-in-time restore; long-term retention preserves selected backups for extended periods. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

Restore a database to 14:30 before an accidental delete. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. PITR restores to a new database within configured retention; LTR policies retain backups separately; geo-restore depends on redundancy.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

Concept map for **Backups**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Storage & Databases<br/>module: Azure SQL"] --> T(["Backups"])
  T --> D["What it is<br/>PITR restores to a new database<br/>within configured retention, LTR<br/>policies retain backups<br/>separately, geo-restore ..."]
  T --> W["Why it matters<br/>Restore a database to 14:30 before<br/>an accidental delete."]
  D --> E["Real example<br/>Restore a database to 14:30 before<br/>an accidental delete."]
  D --> M["Watch out<br/>Treating backups as a substitute<br/>for testing restores or expecting<br/>in-place PITR."]
```

## Real-World Example

Restore a database to 14:30 before an accidental delete.

## Platform Syntax Reference

```sql
-- Restore creates a NEW database (illustrative syntax)
-- Azure portal: SQL Database -> Restore -> select point in time
```

**Reference only, not executed:** Adapt account names, endpoints, permissions and versions.

## Common Mistakes

- Treating backups as a substitute for testing restores or expecting in-place PITR.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Treating backups as a substitute for testing restores or expecting in-place PITR.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: Backups?
> level: Basic | type: Definition

Azure SQL automatic backups enable point-in-time restore; long-term retention preserves selected backups for extended periods.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

PITR restores to a new database within configured retention; LTR policies retain backups separately; geo-restore depends on redundancy.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

Restore a database to 14:30 before an accidental delete. **Risk:** Treating backups as a substitute for testing restores or expecting in-place PITR.

## Check Your Understanding

<details>
<summary>What is the key pitfall with backups?</summary>

**Answer:** Treating backups as a substitute for testing restores or expecting in-place PITR.

</details>

## Practice

1. Perform a sandbox PITR and record recovery steps.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- Azure SQL automatic backups enable point-in-time restore; long-term retention preserves selected backups for extended periods.
- PITR restores to a new database within configured retention; LTR policies retain backups separately; geo-restore depends on redundancy.
- **Avoid:** Treating backups as a substitute for testing restores or expecting in-place PITR.
