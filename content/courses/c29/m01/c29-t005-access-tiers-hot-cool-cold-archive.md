---
id: c29-t005
title: "Access tiers (Hot, Cool, Cold, Archive)"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, access-tiers-hot-cool-cold-archive]
objectives:
  - "Explain Access tiers (Hot, Cool, Cold, Archive) clearly in an interview."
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

**Access tiers (Hot, Cool, Cold, Archive)**

## Short Interview Definition

Hot, Cool, Cold and Archive are blob access tiers trading storage price against access/retrieval cost and latency.

## Technical Definition

Online tiers support immediate reads with different minimum retention/early-deletion charges; Archive is offline and must be rehydrated.

## Detailed Explanation

**What it means:** Hot, Cool, Cold and Archive are blob access tiers trading storage price against access/retrieval cost and latency.

**What happens under the hood:** Online tiers support immediate reads with different minimum retention/early-deletion charges; Archive is offline and must be rehydrated.

**When to use it:** Keep recent logs Hot, older logs Cool/Cold, and rare legal archives in Archive if retrieval delay is acceptable.

**Design trade-off:** Archiving files needed by daily jobs or ignoring early deletion fees.

## Simple Explanation

Think about the job the service must do. Hot, Cool, Cold and Archive are blob access tiers trading storage price against access/retrieval cost and latency. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

Keep recent logs Hot, older logs Cool/Cold, and rare legal archives in Archive if retrieval delay is acceptable. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. Online tiers support immediate reads with different minimum retention/early-deletion charges; Archive is offline and must be rehydrated.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

This diagram shows how **Access tiers (Hot, Cool, Cold, Archive)** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  NEW["new file"] --> HOT["Hot tier<br/>frequent access"]
  HOT -->|"30 days no access"| COOL["Cool tier"]
  COOL -->|"90 days"| COLD["Cold tier"]
  COLD -->|"180 days"| ARC["Archive (offline, hours to rehydrate)"]
```

## Real-World Example

Keep recent logs Hot, older logs Cool/Cold, and rare legal archives in Archive if retrieval delay is acceptable.

## Common Mistakes

- Archiving files needed by daily jobs or ignoring early deletion fees.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Archiving files needed by daily jobs or ignoring early deletion fees.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: Access tiers (Hot, Cool, Cold, Archive)?
> level: Basic | type: Definition

Hot, Cool, Cold and Archive are blob access tiers trading storage price against access/retrieval cost and latency.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Online tiers support immediate reads with different minimum retention/early-deletion charges; Archive is offline and must be rehydrated.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

Keep recent logs Hot, older logs Cool/Cold, and rare legal archives in Archive if retrieval delay is acceptable. **Risk:** Archiving files needed by daily jobs or ignoring early deletion fees.

## Check Your Understanding

<details>
<summary>What is the key pitfall with access tiers (hot, cool, cold, archive)?</summary>

**Answer:** Archiving files needed by daily jobs or ignoring early deletion fees.

</details>

## Practice

1. Model a 1 TB dataset with monthly read frequency and retention before tiering.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- Hot, Cool, Cold and Archive are blob access tiers trading storage price against access/retrieval cost and latency.
- Online tiers support immediate reads with different minimum retention/early-deletion charges; Archive is offline and must be rehydrated.
- **Avoid:** Archiving files needed by daily jobs or ignoring early deletion fees.
