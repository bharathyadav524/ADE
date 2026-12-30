---
id: c38-t004
title: ADF ingestion pipeline
status: review
sample: false
difficulty: All levels
version: 1.0.0
updated: '2026-12-30'
tags:
- Intermediate Projects
- Data Engineering Projects
objectives:
- Design and explain ADF ingestion pipeline
- Define acceptance criteria and failure handling
prerequisites: []
related: []
glossary: []
changelog:
- Initial project lesson
---

# ADF ingestion pipeline

## Interview Question
How would you design, implement, evaluate and deploy **ADF ingestion pipeline** in a real project?

## Short Interview Definition
ADF ingestion pipeline is a practical AI engineering deliverable where the business requirement is translated into a testable workflow, with measurable quality and operational safeguards.

## Technical Definition
**Suggested stack:** Azure Data Factory, ADLS Gen2, Azure SQL. **Project outcome:** Copy daily ERP extracts into dated lake folders. This is an illustrative architecture, not an executed application.

## Detailed Explanation
### Business problem
Copy daily ERP extracts into dated lake folders. First identify the user, the input data and the action taken on the result. Record a baseline, such as current manual effort or error rate, so the project has a measurable purpose.

### Requirements
- **Functional:** accept validated inputs, run the selected model or workflow, and return a clear result with useful provenance.
- **Nonfunctional:** limit latency and cost, handle failures, protect data and support reproducible evaluation.
- **Acceptance:** Compare source and sink row counts and capture run IDs.

### Prerequisites and tools
Azure Data Factory, ADLS Gen2, Azure SQL. Prepare a small, permission-safe dataset, environment variables for configuration, version-pinned dependencies and a repeatable evaluation set.

## Simple Explanation
Imagine a team needs to **copy daily erp extracts into dated lake folders**. The project turns that need into an input, a processing step and a result that can be checked rather than trusted blindly.

## Why It Matters
A demo that returns an answer is not the same as a reliable project. Evaluation, authorization, failure handling and deployment evidence make the difference.

## How It Works Internally
1. **Input:** validate data types, required fields and caller permissions.
2. **Preparation:** clean or chunk the input, select relevant features or context and record data provenance.
3. **Processing:** execute the model, retrieval or application workflow using Azure Data Factory, ADLS Gen2, Azure SQL.
4. **Output:** validate response structure, attach confidence or source evidence when appropriate and handle uncertainty.
5. **Evaluation:** Compare source and sink row counts and capture run IDs.
6. **Operations:** log correlation IDs, monitor errors and latency, and provide a rollback path.

## Visual Explanation

Concept map for **ADF ingestion pipeline**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Engineering Projects<br/>module: Intermediate Projects"] --> T(["ADF ingestion pipeline"])
  T --> D["What it is<br/>Suggested stack: Azure Data<br/>Factory, ADLS Gen2, Azure SQL."]
  T --> W["Why it matters<br/>A demo that returns an answer is<br/>not the same as a reliable<br/>project."]
  D --> E["Real example<br/>Copy daily ERP extracts into dated<br/>lake folders."]
  D --> M["Watch out<br/>Measuring only a successful demo<br/>rather than a held-out test or<br/>failure case."]
```

## Real-World Example
Copy daily ERP extracts into dated lake folders. A useful portfolio demonstration includes a sample request, expected response, test report and a short explanation of what happens when the request cannot be answered safely.

## Implementation Steps
1. Write a one-page problem statement and define an evaluation metric.
2. Create a small representative dataset and a holdout set without leakage.
3. Implement a baseline before adding model or infrastructure complexity.
4. Add input validation, exception handling and permission checks.
5. Run quality and negative-path tests: Compare source and sink row counts and capture run IDs.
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

### 1. What business problem does ADF ingestion pipeline solve?
> level: Basic | type: Definition

Copy daily ERP extracts into dated lake folders. Define the user and a baseline metric before building.

### 2. What technology would you choose and why?
> level: Intermediate | type: Scenario-based

Start with Azure Data Factory, ADLS Gen2, Azure SQL; benchmark against a simpler baseline and choose based on data privacy, quality, latency, cost and maintainability.

### 3. How do you know the project is production-ready?
> level: Advanced | type: Troubleshooting

Compare source and sink row counts and capture run IDs. Also demonstrate authorization, recovery, observability, deployment rollback and documented limitations.

## Check Your Understanding
<details><summary>What is one acceptance test for this project?</summary>
Compare source and sink row counts and capture run IDs.
</details>

## Practice
1. Draw the data flow, identify trust boundaries and list three negative-path tests.
2. Define one baseline metric, one quality metric and one operational metric for **ADF ingestion pipeline**.

## Summary
- **Outcome:** Copy daily ERP extracts into dated lake folders.
- **Stack:** Azure Data Factory, ADLS Gen2, Azure SQL.
- **Proof of success:** Compare source and sink row counts and capture run IDs.
