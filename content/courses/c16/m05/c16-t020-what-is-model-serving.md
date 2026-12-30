---
id: c16-t020
title: "What is model serving?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [mlops, llmops, what-is-model-serving]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a production workflow.
prerequisites: [c16-t019]
related: [c16-t021]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific course-wide review draft.
---

## Interview Question

**What is model serving?**

## Short Interview Definition

Model serving exposes trained models to applications through an inference interface such as an API or batch job, with versioning, scaling and observability.

## Technical Definition

Model serving exposes trained models to applications through an inference interface such as an API or batch job, with versioning, scaling and observability.

## Detailed Explanation

Model serving exposes trained models to applications through an inference interface such as an API or batch job, with versioning, scaling and observability.

**Worked situation:** Serve a ticket-priority classifier behind an authenticated endpoint.

## Simple Explanation

Think of taking a model from a notebook to a system people depend on. Serve a ticket-priority classifier behind an authenticated endpoint. The important parts are repeatability, correctness, safe release and monitoring.

## Why It Matters

Model serving exposes trained models to applications through an inference interface such as an API or batch job, with versioning, scaling and observability. Production models need operational controls beyond a successful training run.

## How It Works Internally

1. **Define the artifact or operation.** Identify the data, model, service or workflow involved.
2. **Apply the technique.** Model serving exposes trained models to applications through an inference interface such as an API or batch job, with versioning, scaling and observability.
3. **Track evidence.** Record version, metrics, configuration and execution outcome.
4. **Validate the result.** Check correctness, permissions, rollback readiness and monitoring signals.

## Visual Explanation

This diagram shows how **What is model serving?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  APP["app"] -->|"HTTP"| EP["inference endpoint"]
  EP --> PRE["preprocess features"] --> MDL["model vN"] --> POST["postprocess"] --> APP
  BATCH[("nightly batch")] --> JOB["batch scoring job"] --> OUT[("predictions table")]
```

## Real-World Example

Serve a ticket-priority classifier behind an authenticated endpoint.

## Common Mistakes

- Deploying a model without independent evaluation or a rollback path.
- Mixing data versions and model versions without recording lineage.
- Treating a healthy API as proof that predictions remain accurate.

## Troubleshooting

If a production ML workflow fails, inspect dataset version, feature schema, training logs, model artifact, serving configuration and monitoring metrics. Separate infrastructure errors from prediction-quality problems and reproduce failures on controlled inputs.

## Interview Questions

### Q: What is model serving?
> level: Basic | type: Definition

Model serving exposes trained models to applications through an inference interface such as an API or batch job, with versioning, scaling and observability.

### Q: Give a production example.
> level: Intermediate | type: Scenario-based

Serve a ticket-priority classifier behind an authenticated endpoint.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is model serving?</summary>

**Answer:** Model serving exposes trained models to applications through an inference interface such as an API or batch job, with versioning, scaling and observability.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify the relevant versioned artifact and monitoring signal.
3. Describe a failure scenario and a safe rollback or recovery action.

## Summary

- Model serving exposes trained models to applications through an inference interface such as an API or batch job, with versioning, scaling and observability.
- Serve a ticket-priority classifier behind an authenticated endpoint.
