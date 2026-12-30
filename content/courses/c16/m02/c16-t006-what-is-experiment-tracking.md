---
id: c16-t006
title: "What is experiment tracking?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [mlops, llmops, what-is-experiment-tracking]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a production workflow.
prerequisites: [c16-t005]
related: [c16-t007]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific course-wide review draft.
---

## Interview Question

**What is experiment tracking?**

## Short Interview Definition

Experiment tracking records training runs with code and data versions, parameters, metrics and artifacts to make model comparisons reproducible.

## Technical Definition

Experiment tracking records training runs with code and data versions, parameters, metrics and artifacts to make model comparisons reproducible.

## Detailed Explanation

Experiment tracking records training runs with code and data versions, parameters, metrics and artifacts to make model comparisons reproducible.

**Worked situation:** Compare two classifier runs with different learning rates.

## Simple Explanation

Think of taking a model from a notebook to a system people depend on. Compare two classifier runs with different learning rates. The important parts are repeatability, correctness, safe release and monitoring.

## Why It Matters

Experiment tracking records training runs with code and data versions, parameters, metrics and artifacts to make model comparisons reproducible. Production models need operational controls beyond a successful training run.

## How It Works Internally

1. **Define the artifact or operation.** Identify the data, model, service or workflow involved.
2. **Apply the technique.** Experiment tracking records training runs with code and data versions, parameters, metrics and artifacts to make model comparisons reproducible.
3. **Track evidence.** Record version, metrics, configuration and execution outcome.
4. **Validate the result.** Check correctness, permissions, rollback readiness and monitoring signals.

## Visual Explanation

This diagram shows how **What is experiment tracking?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R1["run 1: lr 0.01 -> F1 0.81"] --> TRK[("MLflow tracking<br/>params, metrics, artifacts")]
  R2["run 2: lr 0.1 -> F1 0.86"] --> TRK
  TRK --> REG["Model registry<br/>fraud-model v3"]
  REG --> ST["Staging"] --> PROD["Production alias"]
```

## Real-World Example

Compare two classifier runs with different learning rates.

## Common Mistakes

- Deploying a model without independent evaluation or a rollback path.
- Mixing data versions and model versions without recording lineage.
- Treating a healthy API as proof that predictions remain accurate.

## Troubleshooting

If a production ML workflow fails, inspect dataset version, feature schema, training logs, model artifact, serving configuration and monitoring metrics. Separate infrastructure errors from prediction-quality problems and reproduce failures on controlled inputs.

## Interview Questions

### Q: What is experiment tracking?
> level: Basic | type: Definition

Experiment tracking records training runs with code and data versions, parameters, metrics and artifacts to make model comparisons reproducible.

### Q: Give a production example.
> level: Intermediate | type: Scenario-based

Compare two classifier runs with different learning rates.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is experiment tracking?</summary>

**Answer:** Experiment tracking records training runs with code and data versions, parameters, metrics and artifacts to make model comparisons reproducible.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify the relevant versioned artifact and monitoring signal.
3. Describe a failure scenario and a safe rollback or recovery action.

## Summary

- Experiment tracking records training runs with code and data versions, parameters, metrics and artifacts to make model comparisons reproducible.
- Compare two classifier runs with different learning rates.
