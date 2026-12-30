---
id: c32-t029
title: "Serving an ML model via API"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [fastapi, backend, serving-an-ml-model-via-api]
objectives:
  - "Explain Serving an ML model via API in an interview."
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

**Serving an ML model via API**

## Short Interview Definition

An ML inference API loads a trained model and exposes a typed prediction endpoint.

## Technical Definition

Load model once during startup/lifespan, validate features, preprocess consistently, predict, postprocess and log model version/latency.

## Detailed Explanation

**Meaning:** An ML inference API loads a trained model and exposes a typed prediction endpoint.

**Execution details:** Load model once during startup/lifespan, validate features, preprocess consistently, predict, postprocess and log model version/latency.

**Production example:** Serve churn probability from a scikit-learn model.

**Critical failure mode:** Loading the model on every request or using training-time features inconsistently.

## Simple Explanation

An ML inference API loads a trained model and exposes a typed prediction endpoint. A reliable API behaves like a carefully controlled service counter: it checks the request, does only the permitted work and returns a predictable answer.

## Why It Matters

Serve churn probability from a scikit-learn model. Clear contracts and failure handling prevent costly client and production issues.

## How It Works Internally

1. Receive and validate the HTTP request and caller identity.
2. Load model once during startup/lifespan, validate features, preprocess consistently, predict, postprocess and log model version/latency.
3. Apply business rules and access controls before returning data.
4. Return documented status/response and record safe diagnostics.

## Visual Explanation

Concept map for **Serving an ML model via API**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["APIs, FastAPI & Backend Engineering<br/>module: Serving AI"] --> T(["Serving an ML model via API"])
  T --> D["What it is<br/>Load model once during<br/>startup/lifespan, validate<br/>features, preprocess consistently,<br/>predict, postprocess and log model<br/>..."]
  T --> W["Why it matters<br/>Serve churn probability from a<br/>scikit-learn model."]
  D --> E["Real example<br/>Serve churn probability from a<br/>scikit-learn model."]
  D --> M["Watch out<br/>Loading the model on every request<br/>or using training-time features<br/>inconsistently."]
```

## Real-World Example

Serve churn probability from a scikit-learn model.

## Platform Syntax Reference

```python
@app.post("/predict")
def predict(features: Features):
    score = model.predict_proba([features.model_dump().values()])[0][1]
    return {"score":float(score),"model_version":"v1"}  # illustrative only
```

**Reference only:** Illustrative code; dependencies and surrounding application context may be required.

## Common Mistakes

- Loading the model on every request or using training-time features inconsistently.
- Ignoring authentication, validation, timeout budgets or structured logs.

## Troubleshooting

**Specific issue:** Loading the model on every request or using training-time features inconsistently.

Reproduce with a minimal HTTP request; inspect method, URL, payload, status, correlation ID, exception and dependency latency. Compare the response to OpenAPI and test unauthorized access.

## Interview Questions

### Q: Serving an ML model via API?
> level: Basic | type: Definition

An ML inference API loads a trained model and exposes a typed prediction endpoint.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Load model once during startup/lifespan, validate features, preprocess consistently, predict, postprocess and log model version/latency.

### Q: Describe a production scenario and risk.
> level: Advanced | type: Scenario-based

Serve churn probability from a scikit-learn model. **Risk:** Loading the model on every request or using training-time features inconsistently.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid for serving an ml model via api?</summary>

**Answer:** Loading the model on every request or using training-time features inconsistently.

</details>

## Practice

1. Benchmark p95 latency and test model-version rollback.
2. Write one success, one validation-error and one authorization-error test.

## Summary

- An ML inference API loads a trained model and exposes a typed prediction endpoint.
- Load model once during startup/lifespan, validate features, preprocess consistently, predict, postprocess and log model version/latency.
- **Avoid:** Loading the model on every request or using training-time features inconsistently.
