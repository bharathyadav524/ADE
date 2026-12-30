---
id: c40-t004
title: File formats
status: review
sample: false
difficulty: All levels
version: 1.0.0
updated: '2026-12-30'
tags:
- Fresher Level
- Data Engineering Interview Preparation
objectives:
- Design and explain File formats
- Define acceptance criteria and failure handling
prerequisites: []
related: []
glossary: []
changelog:
- Initial project lesson
---

# File formats

## Interview Question
How would you design, implement, evaluate and deploy **File formats** in a real project?

## Short Interview Definition
File formats is a practical AI engineering deliverable where the business requirement is translated into a testable workflow, with measurable quality and operational safeguards.

## Technical Definition
**Suggested stack:** CSV, JSON, Parquet, Avro, Delta. **Project outcome:** Choose formats for raw and analytical data. This is an illustrative architecture, not an executed application.

## Detailed Explanation
### Business problem
Choose formats for raw and analytical data. First identify the user, the input data and the action taken on the result. Record a baseline, such as current manual effort or error rate, so the project has a measurable purpose.

### Requirements
- **Functional:** accept validated inputs, run the selected model or workflow, and return a clear result with useful provenance.
- **Nonfunctional:** limit latency and cost, handle failures, protect data and support reproducible evaluation.
- **Acceptance:** Compare row vs column storage and schema evolution.

### Prerequisites and tools
CSV, JSON, Parquet, Avro, Delta. Prepare a small, permission-safe dataset, environment variables for configuration, version-pinned dependencies and a repeatable evaluation set.

## Simple Explanation
Imagine a team needs to **choose formats for raw and analytical data**. The project turns that need into an input, a processing step and a result that can be checked rather than trusted blindly.

## Why It Matters
A demo that returns an answer is not the same as a reliable project. Evaluation, authorization, failure handling and deployment evidence make the difference.

## How It Works Internally
1. **Input:** validate data types, required fields and caller permissions.
2. **Preparation:** clean or chunk the input, select relevant features or context and record data provenance.
3. **Processing:** execute the model, retrieval or application workflow using CSV, JSON, Parquet, Avro, Delta.
4. **Output:** validate response structure, attach confidence or source evidence when appropriate and handle uncertainty.
5. **Evaluation:** Compare row vs column storage and schema evolution.
6. **Operations:** log correlation IDs, monitor errors and latency, and provide a rollback path.

## Visual Explanation

This diagram shows how **File formats** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph ROW["Row-based (CSV, Avro)"]
    R1["1, Asha, 500"]
    R2["2, Ravi, 300"]
  end
  subgraph COL["Columnar (Parquet, ORC)"]
    C1["id: 1, 2"]
    C2["name: Asha, Ravi"]
    C3["amount: 500, 300"]
  end
  Q["SUM(amount)"] -->|"reads only amount column"| C3
```

## Real-World Example
Choose formats for raw and analytical data. A useful portfolio demonstration includes a sample request, expected response, test report and a short explanation of what happens when the request cannot be answered safely.

## Implementation Steps
1. Write a one-page problem statement and define an evaluation metric.
2. Create a small representative dataset and a holdout set without leakage.
3. Implement a baseline before adding model or infrastructure complexity.
4. Add input validation, exception handling and permission checks.
5. Run quality and negative-path tests: Compare row vs column storage and schema evolution.
6. Package the service and document environment variables, deployment and rollback.

## Comparison Table
| Option | Advantage | Limitation |
|---|---|---|
| Simple baseline | Cheap, easy to test | May have lower quality |
| Model-powered workflow | Handles more complex inputs | Needs evaluation and monitoring |
| Human review fallback | Reduces risky automated decisions | Adds operational effort |

## Common Mistakes
- Measuring only a successful demo rather than a held-out test or failure case.
- Including credentials, sensitive documents or private prompts in code or logs.
- Adding infrastructure before proving that the baseline solves the business need.

## Troubleshooting
1. Reproduce with a saved input and note the exact failure and timestamp.
2. Check schema, permissions, dependency versions and service quotas.
3. Inspect model output, retrieval evidence and latency separately.
4. Correct one cause, rerun regression tests and document the change.

## Interview Questions

### 1. What business problem does File formats solve?
> level: Basic | type: Definition

Choose formats for raw and analytical data. Define the user and a baseline metric before building.

### 2. What technology would you choose and why?
> level: Intermediate | type: Scenario-based

Start with CSV, JSON, Parquet, Avro, Delta; benchmark against a simpler baseline and choose based on data privacy, quality, latency, cost and maintainability.

### 3. How do you know the project is production-ready?
> level: Advanced | type: Troubleshooting

Compare row vs column storage and schema evolution. Also demonstrate authorization, recovery, observability, deployment rollback and documented limitations.

## Check Your Understanding
<details><summary>What is one acceptance test for this project?</summary>
Compare row vs column storage and schema evolution.
</details>

## Practice
1. Draw the data flow, identify trust boundaries and list three negative-path tests.
2. Define one baseline metric, one quality metric and one operational metric for **File formats**.

## Summary
- **Outcome:** Choose formats for raw and analytical data.
- **Stack:** CSV, JSON, Parquet, Avro, Delta.
- **Proof of success:** Compare row vs column storage and schema evolution.
