---
id: c16-t025
title: "What is canary deployment?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [mlops, llmops, what-is-canary-deployment]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a production workflow.
prerequisites: [c16-t024]
related: [c16-t026]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific course-wide review draft.
---

## Interview Question

**What is canary deployment?**

## Short Interview Definition

Canary deployment initially sends a small portion of live traffic to a new model version, monitors results and gradually increases exposure if safe.

## Technical Definition

Canary deployment initially sends a small portion of live traffic to a new model version, monitors results and gradually increases exposure if safe.

## Detailed Explanation

Canary deployment initially sends a small portion of live traffic to a new model version, monitors results and gradually increases exposure if safe.

**Worked situation:** Route 5% of ticket requests to model v2.

## Simple Explanation

Think of taking a model from a notebook to a system people depend on. Route 5% of ticket requests to model v2. The important parts are repeatability, correctness, safe release and monitoring.

## Why It Matters

Canary deployment initially sends a small portion of live traffic to a new model version, monitors results and gradually increases exposure if safe. Production models need operational controls beyond a successful training run.

## How It Works Internally

1. **Define the artifact or operation.** Identify the data, model, service or workflow involved.
2. **Apply the technique.** Canary deployment initially sends a small portion of live traffic to a new model version, monitors results and gradually increases exposure if safe.
3. **Track evidence.** Record version, metrics, configuration and execution outcome.
4. **Validate the result.** Check correctness, permissions, rollback readiness and monitoring signals.

## Visual Explanation

This diagram shows how **What is canary deployment?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Route 5% of ticket requests to model v2.

## Practical Implementation

```python
traffic=100
print(int(traffic*.05))
```

## Expected Output

```text
5
```

This local example was executed; it is not a cloud-service integration test.

## Common Mistakes

- Deploying a model without independent evaluation or a rollback path.
- Mixing data versions and model versions without recording lineage.
- Treating a healthy API as proof that predictions remain accurate.

## Troubleshooting

If a production ML workflow fails, inspect dataset version, feature schema, training logs, model artifact, serving configuration and monitoring metrics. Separate infrastructure errors from prediction-quality problems and reproduce failures on controlled inputs.

## Interview Questions

### Q: What is canary deployment?
> level: Basic | type: Definition

Canary deployment initially sends a small portion of live traffic to a new model version, monitors results and gradually increases exposure if safe.

### Q: Give a production example.
> level: Intermediate | type: Scenario-based

Route 5% of ticket requests to model v2.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is canary deployment?</summary>

**Answer:** Canary deployment initially sends a small portion of live traffic to a new model version, monitors results and gradually increases exposure if safe.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify the relevant versioned artifact and monitoring signal.
3. Describe a failure scenario and a safe rollback or recovery action.

## Summary

- Canary deployment initially sends a small portion of live traffic to a new model version, monitors results and gradually increases exposure if safe.
- Route 5% of ticket requests to model v2.
