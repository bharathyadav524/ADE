---
id: c32-t040
title: "Model inference API"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [fastapi, backend, model-inference-api]
objectives:
  - "Explain Model inference API in an interview."
  - "Implement a reliable secure backend endpoint."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 32 review draft.
---
## Interview Question

**Model inference API**

## Short Interview Definition

A model inference API provides versioned, low-latency predictions with reproducible preprocessing and monitoring.

## Technical Definition

Load model at startup, validate features, run inference, return prediction/version and monitor drift/errors; support canary and rollback.

## Detailed Explanation

**Meaning:** A model inference API provides versioned, low-latency predictions with reproducible preprocessing and monitoring.

**Execution details:** Load model at startup, validate features, run inference, return prediction/version and monitor drift/errors; support canary and rollback.

**Production example:** Expose fraud risk score from a registered model behind /v1/predict.

**Critical failure mode:** Training-serving skew or leaking sensitive features in logs.

## Simple Explanation

A model inference API provides versioned, low-latency predictions with reproducible preprocessing and monitoring. A reliable API behaves like a carefully controlled service counter: it checks the request, does only the permitted work and returns a predictable answer.

## Why It Matters

Expose fraud risk score from a registered model behind /v1/predict. Clear contracts and failure handling prevent costly client and production issues.

## How It Works Internally

1. Receive and validate the HTTP request and caller identity.
2. Load model at startup, validate features, run inference, return prediction/version and monitor drift/errors; support canary and rollback.
3. Apply business rules and access controls before returning data.
4. Return documented status/response and record safe diagnostics.

## Visual Explanation

Concept map for **Model inference API**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["APIs, FastAPI & Backend Engineering<br/>module: Projects"] --> T(["Model inference API"])
  T --> D["What it is<br/>Load model at startup, validate<br/>features, run inference, return<br/>prediction/version and monitor<br/>drift/errors, support ..."]
  T --> W["Why it matters<br/>Expose fraud risk score from a<br/>registered model behind<br/>/v1/predict."]
  D --> E["Real example<br/>Expose fraud risk score from a<br/>registered model behind<br/>/v1/predict."]
  D --> M["Watch out<br/>Training-serving skew or leaking<br/>sensitive features in logs."]
```

## Real-World Example

Expose fraud risk score from a registered model behind /v1/predict.

## Common Mistakes

- Training-serving skew or leaking sensitive features in logs.
- Ignoring authentication, validation, timeout budgets or structured logs.

## Troubleshooting

**Specific issue:** Training-serving skew or leaking sensitive features in logs.

Reproduce with a minimal HTTP request; inspect method, URL, payload, status, correlation ID, exception and dependency latency. Compare the response to OpenAPI and test unauthorized access.

## Interview Questions

### Q: Model inference API?
> level: Basic | type: Definition

A model inference API provides versioned, low-latency predictions with reproducible preprocessing and monitoring.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Load model at startup, validate features, run inference, return prediction/version and monitor drift/errors; support canary and rollback.

### Q: Describe a production scenario and risk.
> level: Advanced | type: Scenario-based

Expose fraud risk score from a registered model behind /v1/predict. **Risk:** Training-serving skew or leaking sensitive features in logs.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid for model inference api?</summary>

**Answer:** Training-serving skew or leaking sensitive features in logs.

</details>

## Practice

1. Implement contract tests and shadow deployment comparison.
2. Write one success, one validation-error and one authorization-error test.

## Summary

- A model inference API provides versioned, low-latency predictions with reproducible preprocessing and monitoring.
- Load model at startup, validate features, run inference, return prediction/version and monitor drift/errors; support canary and rollback.
- **Avoid:** Training-serving skew or leaking sensitive features in logs.
