---
id: c29-t009
title: "Block, append and page blobs"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, block-append-and-page-blobs]
objectives:
  - "Explain Block, append and page blobs clearly in an interview."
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

**Block, append and page blobs**

## Short Interview Definition

Block blobs suit files and streaming uploads, append blobs support append-only writes, and page blobs support random-access page operations.

## Technical Definition

Block blobs commit block lists; append blobs append blocks; page blobs allow aligned updates and back VM disk scenarios.

## Detailed Explanation

**What it means:** Block blobs suit files and streaming uploads, append blobs support append-only writes, and page blobs support random-access page operations.

**What happens under the hood:** Block blobs commit block lists; append blobs append blocks; page blobs allow aligned updates and back VM disk scenarios.

**When to use it:** Use block blobs for Parquet, append blobs for sequential logs, page blobs for specialized random IO.

**Design trade-off:** Choosing append blobs for frequent in-place modifications.

## Simple Explanation

Think about the job the service must do. Block blobs suit files and streaming uploads, append blobs support append-only writes, and page blobs support random-access page operations. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

Use block blobs for Parquet, append blobs for sequential logs, page blobs for specialized random IO. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. Block blobs commit block lists; append blobs append blocks; page blobs allow aligned updates and back VM disk scenarios.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

This diagram shows how **Block, append and page blobs** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  NEW["new file"] --> HOT["Hot tier<br/>frequent access"]
  HOT -->|"30 days no access"| COOL["Cool tier"]
  COOL -->|"90 days"| COLD["Cold tier"]
  COLD -->|"180 days"| ARC["Archive (offline, hours to rehydrate)"]
```

## Real-World Example

Use block blobs for Parquet, append blobs for sequential logs, page blobs for specialized random IO.

## Common Mistakes

- Choosing append blobs for frequent in-place modifications.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Choosing append blobs for frequent in-place modifications.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: Block, append and page blobs?
> level: Basic | type: Definition

Block blobs suit files and streaming uploads, append blobs support append-only writes, and page blobs support random-access page operations.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Block blobs commit block lists; append blobs append blocks; page blobs allow aligned updates and back VM disk scenarios.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

Use block blobs for Parquet, append blobs for sequential logs, page blobs for specialized random IO. **Risk:** Choosing append blobs for frequent in-place modifications.

## Check Your Understanding

<details>
<summary>What is the key pitfall with block, append and page blobs?</summary>

**Answer:** Choosing append blobs for frequent in-place modifications.

</details>

## Practice

1. Match three workloads to the correct blob type and justify.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- Block blobs suit files and streaming uploads, append blobs support append-only writes, and page blobs support random-access page operations.
- Block blobs commit block lists; append blobs append blocks; page blobs allow aligned updates and back VM disk scenarios.
- **Avoid:** Choosing append blobs for frequent in-place modifications.
