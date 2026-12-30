---
id: c16-t024
title: "What is blue-green deployment?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [mlops, llmops, what-is-blue-green-deployment]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a production workflow.
prerequisites: [c16-t023]
related: [c16-t025]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific course-wide review draft.
---

## Interview Question

**What is blue-green deployment?**

## Short Interview Definition

Blue-green deployment maintains two production environments and switches traffic from the old version to a validated new version for controlled rollout and rollback.

## Technical Definition

Blue-green deployment maintains two production environments and switches traffic from the old version to a validated new version for controlled rollout and rollback.

## Detailed Explanation

Blue-green deployment maintains two production environments and switches traffic from the old version to a validated new version for controlled rollout and rollback.

**Worked situation:** Switch from model Blue v1 to Green v2 after smoke tests.

## Simple Explanation

Think of taking a model from a notebook to a system people depend on. Switch from model Blue v1 to Green v2 after smoke tests. The important parts are repeatability, correctness, safe release and monitoring.

## Why It Matters

Blue-green deployment maintains two production environments and switches traffic from the old version to a validated new version for controlled rollout and rollback. Production models need operational controls beyond a successful training run.

## How It Works Internally

1. **Define the artifact or operation.** Identify the data, model, service or workflow involved.
2. **Apply the technique.** Blue-green deployment maintains two production environments and switches traffic from the old version to a validated new version for controlled rollout and rollback.
3. **Track evidence.** Record version, metrics, configuration and execution outcome.
4. **Validate the result.** Check correctness, permissions, rollback readiness and monitoring signals.

## Visual Explanation

This diagram shows how **What is blue-green deployment?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  U["traffic 100%"] --> LB["router"]
  LB -->|"95%"| V1["model v1 (current)"]
  LB -->|"5%"| V2["model v2 (canary)"]
  V2 --> MON{"metrics OK?"}
  MON -->|"yes"| INC["increase to 25%, 50%, 100%"]
  MON -->|"no"| RB["roll back to v1"]
```

## Real-World Example

Switch from model Blue v1 to Green v2 after smoke tests.

## Common Mistakes

- Deploying a model without independent evaluation or a rollback path.
- Mixing data versions and model versions without recording lineage.
- Treating a healthy API as proof that predictions remain accurate.

## Troubleshooting

If a production ML workflow fails, inspect dataset version, feature schema, training logs, model artifact, serving configuration and monitoring metrics. Separate infrastructure errors from prediction-quality problems and reproduce failures on controlled inputs.

## Interview Questions

### Q: What is blue-green deployment?
> level: Basic | type: Definition

Blue-green deployment maintains two production environments and switches traffic from the old version to a validated new version for controlled rollout and rollback.

### Q: Give a production example.
> level: Intermediate | type: Scenario-based

Switch from model Blue v1 to Green v2 after smoke tests.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is blue-green deployment?</summary>

**Answer:** Blue-green deployment maintains two production environments and switches traffic from the old version to a validated new version for controlled rollout and rollback.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify the relevant versioned artifact and monitoring signal.
3. Describe a failure scenario and a safe rollback or recovery action.

## Summary

- Blue-green deployment maintains two production environments and switches traffic from the old version to a validated new version for controlled rollout and rollback.
- Switch from model Blue v1 to Green v2 after smoke tests.
