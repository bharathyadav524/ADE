---
id: c16-t030
title: "What is concept drift?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [mlops, llmops, what-is-concept-drift]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a production workflow.
prerequisites: [c16-t029]
related: [c16-t031]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific course-wide review draft.
---

## Interview Question

**What is concept drift?**

## Short Interview Definition

Concept drift occurs when the relationship between inputs and target outcomes changes over time, reducing predictive validity.

## Technical Definition

Concept drift occurs when the relationship between inputs and target outcomes changes over time, reducing predictive validity.

## Detailed Explanation

Concept drift occurs when the relationship between inputs and target outcomes changes over time, reducing predictive validity.

**Worked situation:** The meaning of a “high priority” ticket changes after a new policy.

## Simple Explanation

Think of taking a model from a notebook to a system people depend on. The meaning of a “high priority” ticket changes after a new policy. The important parts are repeatability, correctness, safe release and monitoring.

## Why It Matters

Concept drift occurs when the relationship between inputs and target outcomes changes over time, reducing predictive validity. Production models need operational controls beyond a successful training run.

## How It Works Internally

1. **Define the artifact or operation.** Identify the data, model, service or workflow involved.
2. **Apply the technique.** Concept drift occurs when the relationship between inputs and target outcomes changes over time, reducing predictive validity.
3. **Track evidence.** Record version, metrics, configuration and execution outcome.
4. **Validate the result.** Check correctness, permissions, rollback readiness and monitoring signals.

## Visual Explanation

This diagram shows how **What is concept drift?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  TRAIN["training data distribution"] --> CMP["compare (PSI, KS test)"]
  PROD["production data distribution"] --> CMP
  CMP --> Q{"drift above threshold?"}
  Q -->|"yes"| A["alert + retrain"]
  Q -->|"no"| OK["keep serving"]
```

## Real-World Example

The meaning of a “high priority” ticket changes after a new policy.

## Common Mistakes

- Deploying a model without independent evaluation or a rollback path.
- Mixing data versions and model versions without recording lineage.
- Treating a healthy API as proof that predictions remain accurate.

## Troubleshooting

If a production ML workflow fails, inspect dataset version, feature schema, training logs, model artifact, serving configuration and monitoring metrics. Separate infrastructure errors from prediction-quality problems and reproduce failures on controlled inputs.

## Interview Questions

### Q: What is concept drift?
> level: Basic | type: Definition

Concept drift occurs when the relationship between inputs and target outcomes changes over time, reducing predictive validity.

### Q: Give a production example.
> level: Intermediate | type: Scenario-based

The meaning of a “high priority” ticket changes after a new policy.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is concept drift?</summary>

**Answer:** Concept drift occurs when the relationship between inputs and target outcomes changes over time, reducing predictive validity.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify the relevant versioned artifact and monitoring signal.
3. Describe a failure scenario and a safe rollback or recovery action.

## Summary

- Concept drift occurs when the relationship between inputs and target outcomes changes over time, reducing predictive validity.
- The meaning of a “high priority” ticket changes after a new policy.
