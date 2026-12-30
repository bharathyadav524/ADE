---
id: c30-t016
title: "PII detection"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai, pii-detection]
objectives:
  - "Explain PII detection in an interview."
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

**PII detection**

## Short Interview Definition

PII detection locates potentially identifying spans such as email addresses, phone numbers and IDs for masking or review.

## Technical Definition

Detection returns entity category and offsets; redact carefully and evaluate false positives/negatives, including locale-specific formats.

## Detailed Explanation

**Concept:** PII detection locates potentially identifying spans such as email addresses, phone numbers and IDs for masking or review.

**Internal process:** Detection returns entity category and offsets; redact carefully and evaluate false positives/negatives, including locale-specific formats.

**When it is useful:** Mask phone numbers before sending support text to downstream analytics.

**What to verify:** Assuming automatic PII detection catches every identifier or makes data anonymous.

## Simple Explanation

PII detection locates potentially identifying spans such as email addresses, phone numbers and IDs for masking or review. In everyday terms, the application gives the service an input and receives an output that still needs checking against the real task.

## Why It Matters

Mask phone numbers before sending support text to downstream analytics.

## How It Works Internally

1. Select the service, model/deployment and region for the task.
2. Authenticate and submit the correct input format.
3. Detection returns entity category and offsets; redact carefully and evaluate false positives/negatives, including locale-specific formats.
4. Validate output, handle errors and monitor safety, latency and cost.

## Visual Explanation

This diagram shows how **PII detection** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  RAW["raw record: name, email, phone"] --> CLS["classify PII"]
  CLS --> T["tokenize / hash identifiers"]
  T --> AN[("analytics data without direct identity")]
  RET["retention rule: delete after N years"] -.-> AN
```

## Real-World Example

Mask phone numbers before sending support text to downstream analytics.

## Platform Syntax Reference

```text
Input: "Contact alice@example.com" -> entity Email (offset) -> redact before logging
```

**Not executed:** Illustrative reference. Adapt API version, deployment, SDK and credentials.

## Common Mistakes

- Assuming automatic PII detection catches every identifier or makes data anonymous.
- Deploying without an evaluation set, identity controls and cost monitoring.

## Troubleshooting

**Likely issue:** Assuming automatic PII detection catches every identifier or makes data anonymous.

Check request ID, endpoint, API version, model deployment, role assignments, 429/4xx/5xx responses and service logs. Reproduce with a minimal safe input and compare against an expected labeled result.

## Interview Questions

### Q: PII detection?
> level: Basic | type: Definition

PII detection locates potentially identifying spans such as email addresses, phone numbers and IDs for masking or review.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Detection returns entity category and offsets; redact carefully and evaluate false positives/negatives, including locale-specific formats.

### Q: Give a production use case and a risk.
> level: Advanced | type: Scenario-based

Mask phone numbers before sending support text to downstream analytics. **Risk:** Assuming automatic PII detection catches every identifier or makes data anonymous.

## Check Your Understanding

<details>
<summary>What is the key risk with pii detection?</summary>

**Answer:** Assuming automatic PII detection catches every identifier or makes data anonymous.

</details>

## Practice

1. Run a synthetic dataset of IDs and inspect missed formats.
2. Write a test case for latency, correctness and safe failure handling.

## Summary

- PII detection locates potentially identifying spans such as email addresses, phone numbers and IDs for masking or review.
- Detection returns entity category and offsets; redact carefully and evaluate false positives/negatives, including locale-specific formats.
- **Avoid:** Assuming automatic PII detection catches every identifier or makes data anonymous.
