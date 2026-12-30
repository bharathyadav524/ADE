---
id: c30-t022
title: "Prebuilt vs custom models"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai, prebuilt-vs-custom-models]
objectives:
  - "Explain Prebuilt vs custom models in an interview."
  - "Use the Azure AI capability safely in an application."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 30 review draft.
---
## Interview Question

**Prebuilt vs custom models**

## Short Interview Definition

Prebuilt models recognize common document types; custom models are trained or configured for organization-specific layouts and fields.

## Technical Definition

Choose prebuilt invoices/receipts/IDs when supported; use custom extraction/classification when documents differ; evaluate labeled examples.

## Detailed Explanation

**Concept:** Prebuilt models recognize common document types; custom models are trained or configured for organization-specific layouts and fields.

**Internal process:** Choose prebuilt invoices/receipts/IDs when supported; use custom extraction/classification when documents differ; evaluate labeled examples.

**When it is useful:** Use prebuilt invoice for standard vendors, custom model for a specialized form.

**What to verify:** Training a custom model before testing a suitable prebuilt one.

## Simple Explanation

Prebuilt models recognize common document types; custom models are trained or configured for organization-specific layouts and fields. In everyday terms, the application gives the service an input and receives an output that still needs checking against the real task.

## Why It Matters

Use prebuilt invoice for standard vendors, custom model for a specialized form.

## How It Works Internally

1. Select the service, model/deployment and region for the task.
2. Authenticate and submit the correct input format.
3. Choose prebuilt invoices/receipts/IDs when supported; use custom extraction/classification when documents differ; evaluate labeled examples.
4. Validate output, handle errors and monitor safety, latency and cost.

## Visual Explanation

Concept map for **Prebuilt vs custom models**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure AI Services<br/>module: Vision & Document Services"] --> T(["Prebuilt vs custom models"])
  T --> A["Prebuilt"]
  T --> B["custom models"]
  T --> D["What it is<br/>Choose prebuilt<br/>invoices/receipts/IDs when<br/>supported, use custom<br/>extraction/classification when<br/>documents differ ..."]
  T --> W["Why it matters<br/>Use prebuilt invoice for standard<br/>vendors, custom model for a<br/>specialized form."]
  D --> E["Real example<br/>Use prebuilt invoice for standard<br/>vendors, custom model for a<br/>specialized form."]
  D --> M["Watch out<br/>Training a custom model before<br/>testing a suitable prebuilt one."]
```

## Real-World Example

Use prebuilt invoice for standard vendors, custom model for a specialized form.

## Common Mistakes

- Training a custom model before testing a suitable prebuilt one.
- Deploying without an evaluation set, identity controls and cost monitoring.

## Troubleshooting

**Likely issue:** Training a custom model before testing a suitable prebuilt one.

Check request ID, endpoint, API version, model deployment, role assignments, 429/4xx/5xx responses and service logs. Reproduce with a minimal safe input and compare against an expected labeled result.

## Interview Questions

### Q: Prebuilt vs custom models?
> level: Basic | type: Definition

Prebuilt models recognize common document types; custom models are trained or configured for organization-specific layouts and fields.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Choose prebuilt invoices/receipts/IDs when supported; use custom extraction/classification when documents differ; evaluate labeled examples.

### Q: Give a production use case and a risk.
> level: Advanced | type: Scenario-based

Use prebuilt invoice for standard vendors, custom model for a specialized form. **Risk:** Training a custom model before testing a suitable prebuilt one.

## Check Your Understanding

<details>
<summary>What is the key risk with prebuilt vs custom models?</summary>

**Answer:** Training a custom model before testing a suitable prebuilt one.

</details>

## Practice

1. Compare accuracy, setup effort and maintenance on 100 sample documents.
2. Write a test case for latency, correctness and safe failure handling.

## Summary

- Prebuilt models recognize common document types; custom models are trained or configured for organization-specific layouts and fields.
- Choose prebuilt invoices/receipts/IDs when supported; use custom extraction/classification when documents differ; evaluate labeled examples.
- **Avoid:** Training a custom model before testing a suitable prebuilt one.
