---
id: c16-t029
title: "What is data drift?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [mlops, llmops, what-is-data-drift]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a production workflow.
prerequisites: [c16-t028]
related: [c16-t030]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific course-wide review draft.
---

## Interview Question

**What is data drift?**

## Short Interview Definition

Data drift is a change in input-feature distribution between reference and current data, whether or not the target relationship has changed.

## Technical Definition

Data drift is a change in input-feature distribution between reference and current data, whether or not the target relationship has changed.

## Detailed Explanation

Data drift is a change in input-feature distribution between reference and current data, whether or not the target relationship has changed.

**Worked situation:** Production tickets contain many new product names absent from training.

## Simple Explanation

Think of taking a model from a notebook to a system people depend on. Production tickets contain many new product names absent from training. The important parts are repeatability, correctness, safe release and monitoring.

## Why It Matters

Data drift is a change in input-feature distribution between reference and current data, whether or not the target relationship has changed. Production models need operational controls beyond a successful training run.

## How It Works Internally

1. **Define the artifact or operation.** Identify the data, model, service or workflow involved.
2. **Apply the technique.** Data drift is a change in input-feature distribution between reference and current data, whether or not the target relationship has changed.
3. **Track evidence.** Record version, metrics, configuration and execution outcome.
4. **Validate the result.** Check correctness, permissions, rollback readiness and monitoring signals.

## Visual Explanation

This diagram shows how **What is data drift?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  TRAIN["training data distribution"] --> CMP["compare (PSI, KS test)"]
  PROD["production data distribution"] --> CMP
  CMP --> Q{"drift above threshold?"}
  Q -->|"yes"| A["alert + retrain"]
  Q -->|"no"| OK["keep serving"]
```

## Real-World Example

Production tickets contain many new product names absent from training.

## Practical Implementation

```python
baseline=[10,20,30];current=[20,30,40]
print(sum(current)/len(current)-sum(baseline)/len(baseline))
```

## Expected Output

```text
10.0
```

This local example was executed; it is not a cloud-service integration test.

## Common Mistakes

- Deploying a model without independent evaluation or a rollback path.
- Mixing data versions and model versions without recording lineage.
- Treating a healthy API as proof that predictions remain accurate.

## Troubleshooting

If a production ML workflow fails, inspect dataset version, feature schema, training logs, model artifact, serving configuration and monitoring metrics. Separate infrastructure errors from prediction-quality problems and reproduce failures on controlled inputs.

## Interview Questions

### Q: What is data drift?
> level: Basic | type: Definition

Data drift is a change in input-feature distribution between reference and current data, whether or not the target relationship has changed.

### Q: Give a production example.
> level: Intermediate | type: Scenario-based

Production tickets contain many new product names absent from training.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is data drift?</summary>

**Answer:** Data drift is a change in input-feature distribution between reference and current data, whether or not the target relationship has changed.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify the relevant versioned artifact and monitoring signal.
3. Describe a failure scenario and a safe rollback or recovery action.

## Summary

- Data drift is a change in input-feature distribution between reference and current data, whether or not the target relationship has changed.
- Production tickets contain many new product names absent from training.
