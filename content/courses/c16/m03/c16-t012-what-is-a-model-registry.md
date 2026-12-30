---
id: c16-t012
title: "What is a model registry?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [mlops, llmops, what-is-a-model-registry]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a production workflow.
prerequisites: [c16-t011]
related: [c16-t013]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific course-wide review draft.
---

## Interview Question

**What is a model registry?**

## Short Interview Definition

A model registry is a catalog of model versions and metadata used to track approval, lineage, promotion and deployment references.

## Technical Definition

A model registry is a catalog of model versions and metadata used to track approval, lineage, promotion and deployment references.

## Detailed Explanation

A model registry is a catalog of model versions and metadata used to track approval, lineage, promotion and deployment references.

**Worked situation:** Promote classifier version 7 to production after evaluation.

## Simple Explanation

Think of taking a model from a notebook to a system people depend on. Promote classifier version 7 to production after evaluation. The important parts are repeatability, correctness, safe release and monitoring.

## Why It Matters

A model registry is a catalog of model versions and metadata used to track approval, lineage, promotion and deployment references. Production models need operational controls beyond a successful training run.

## How It Works Internally

1. **Define the artifact or operation.** Identify the data, model, service or workflow involved.
2. **Apply the technique.** A model registry is a catalog of model versions and metadata used to track approval, lineage, promotion and deployment references.
3. **Track evidence.** Record version, metrics, configuration and execution outcome.
4. **Validate the result.** Check correctness, permissions, rollback readiness and monitoring signals.

## Visual Explanation

This diagram shows how **What is a model registry?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R1["run 1: lr 0.01 -> F1 0.81"] --> TRK[("MLflow tracking<br/>params, metrics, artifacts")]
  R2["run 2: lr 0.1 -> F1 0.86"] --> TRK
  TRK --> REG["Model registry<br/>fraud-model v3"]
  REG --> ST["Staging"] --> PROD["Production alias"]
```

## Real-World Example

Promote classifier version 7 to production after evaluation.

## Common Mistakes

- Deploying a model without independent evaluation or a rollback path.
- Mixing data versions and model versions without recording lineage.
- Treating a healthy API as proof that predictions remain accurate.

## Troubleshooting

If a production ML workflow fails, inspect dataset version, feature schema, training logs, model artifact, serving configuration and monitoring metrics. Separate infrastructure errors from prediction-quality problems and reproduce failures on controlled inputs.

## Interview Questions

### Q: What is a model registry?
> level: Basic | type: Definition

A model registry is a catalog of model versions and metadata used to track approval, lineage, promotion and deployment references.

### Q: Give a production example.
> level: Intermediate | type: Scenario-based

Promote classifier version 7 to production after evaluation.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is a model registry?</summary>

**Answer:** A model registry is a catalog of model versions and metadata used to track approval, lineage, promotion and deployment references.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify the relevant versioned artifact and monitoring signal.
3. Describe a failure scenario and a safe rollback or recovery action.

## Summary

- A model registry is a catalog of model versions and metadata used to track approval, lineage, promotion and deployment references.
- Promote classifier version 7 to production after evaluation.
