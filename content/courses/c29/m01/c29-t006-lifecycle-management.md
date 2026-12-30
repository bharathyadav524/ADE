---
id: c29-t006
title: "Lifecycle management"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, lifecycle-management]
objectives:
  - "Explain Lifecycle management clearly in an interview."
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

**Lifecycle management**

## Short Interview Definition

Lifecycle management automates tier changes and deletion based on age, last access or blob properties.

## Technical Definition

Storage account rules filter blobs by prefix/tags and perform actions after conditions; policies are evaluated asynchronously.

## Detailed Explanation

**What it means:** Lifecycle management automates tier changes and deletion based on age, last access or blob properties.

**What happens under the hood:** Storage account rules filter blobs by prefix/tags and perform actions after conditions; policies are evaluated asynchronously.

**When to use it:** Move raw logs to Cool after 30 days and delete after an approved retention period.

**Design trade-off:** Deleting data still needed for audit, legal hold or Delta time travel.

## Simple Explanation

Think about the job the service must do. Lifecycle management automates tier changes and deletion based on age, last access or blob properties. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

Move raw logs to Cool after 30 days and delete after an approved retention period. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. Storage account rules filter blobs by prefix/tags and perform actions after conditions; policies are evaluated asynchronously.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

This diagram shows how **Lifecycle management** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  NEW["new file"] --> HOT["Hot tier<br/>frequent access"]
  HOT -->|"30 days no access"| COOL["Cool tier"]
  COOL -->|"90 days"| COLD["Cold tier"]
  COLD -->|"180 days"| ARC["Archive (offline, hours to rehydrate)"]
```

## Real-World Example

Move raw logs to Cool after 30 days and delete after an approved retention period.

## Common Mistakes

- Deleting data still needed for audit, legal hold or Delta time travel.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Deleting data still needed for audit, legal hold or Delta time travel.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: Lifecycle management?
> level: Basic | type: Definition

Lifecycle management automates tier changes and deletion based on age, last access or blob properties.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Storage account rules filter blobs by prefix/tags and perform actions after conditions; policies are evaluated asynchronously.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

Move raw logs to Cool after 30 days and delete after an approved retention period. **Risk:** Deleting data still needed for audit, legal hold or Delta time travel.

## Check Your Understanding

<details>
<summary>What is the key pitfall with lifecycle management?</summary>

**Answer:** Deleting data still needed for audit, legal hold or Delta time travel.

</details>

## Practice

1. Create a policy draft and test on a non-production prefix.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- Lifecycle management automates tier changes and deletion based on age, last access or blob properties.
- Storage account rules filter blobs by prefix/tags and perform actions after conditions; policies are evaluated asynchronously.
- **Avoid:** Deleting data still needed for audit, legal hold or Delta time travel.
