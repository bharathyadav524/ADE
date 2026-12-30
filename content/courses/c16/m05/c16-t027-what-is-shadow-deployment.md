---
id: c16-t027
title: "What is shadow deployment?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [mlops, llmops, what-is-shadow-deployment]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a production workflow.
prerequisites: [c16-t026]
related: [c16-t028]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific course-wide review draft.
---

## Interview Question

**What is shadow deployment?**

## Short Interview Definition

Shadow deployment sends copies of production requests to a candidate model without using its predictions for user-facing decisions.

## Technical Definition

Shadow deployment sends copies of production requests to a candidate model without using its predictions for user-facing decisions.

## Detailed Explanation

Shadow deployment sends copies of production requests to a candidate model without using its predictions for user-facing decisions.

**Worked situation:** Run model v2 alongside v1 and compare predictions silently.

## Simple Explanation

Think of taking a model from a notebook to a system people depend on. Run model v2 alongside v1 and compare predictions silently. The important parts are repeatability, correctness, safe release and monitoring.

## Why It Matters

Shadow deployment sends copies of production requests to a candidate model without using its predictions for user-facing decisions. Production models need operational controls beyond a successful training run.

## How It Works Internally

1. **Define the artifact or operation.** Identify the data, model, service or workflow involved.
2. **Apply the technique.** Shadow deployment sends copies of production requests to a candidate model without using its predictions for user-facing decisions.
3. **Track evidence.** Record version, metrics, configuration and execution outcome.
4. **Validate the result.** Check correctness, permissions, rollback readiness and monitoring signals.

## Visual Explanation

This diagram shows how **What is shadow deployment?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Run model v2 alongside v1 and compare predictions silently.

## Common Mistakes

- Deploying a model without independent evaluation or a rollback path.
- Mixing data versions and model versions without recording lineage.
- Treating a healthy API as proof that predictions remain accurate.

## Troubleshooting

If a production ML workflow fails, inspect dataset version, feature schema, training logs, model artifact, serving configuration and monitoring metrics. Separate infrastructure errors from prediction-quality problems and reproduce failures on controlled inputs.

## Interview Questions

### Q: What is shadow deployment?
> level: Basic | type: Definition

Shadow deployment sends copies of production requests to a candidate model without using its predictions for user-facing decisions.

### Q: Give a production example.
> level: Intermediate | type: Scenario-based

Run model v2 alongside v1 and compare predictions silently.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is shadow deployment?</summary>

**Answer:** Shadow deployment sends copies of production requests to a candidate model without using its predictions for user-facing decisions.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify the relevant versioned artifact and monitoring signal.
3. Describe a failure scenario and a safe rollback or recovery action.

## Summary

- Shadow deployment sends copies of production requests to a candidate model without using its predictions for user-facing decisions.
- Run model v2 alongside v1 and compare predictions silently.
