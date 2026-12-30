---
id: c30-t015
title: "Named entity recognition"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai, named-entity-recognition]
objectives:
  - "Explain Named entity recognition in an interview."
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

**Named entity recognition**

## Short Interview Definition

Named entity recognition finds and categorizes spans such as people, organizations, places, dates and quantities in text.

## Technical Definition

The model returns category, text offsets and confidence; application logic may normalize or resolve entities afterward.

## Detailed Explanation

**Concept:** Named entity recognition finds and categorizes spans such as people, organizations, places, dates and quantities in text.

**Internal process:** The model returns category, text offsets and confidence; application logic may normalize or resolve entities afterward.

**When it is useful:** Extract supplier names and invoice dates from procurement emails.

**What to verify:** Assuming every detected entity is correctly resolved to a real-world identity.

## Simple Explanation

Named entity recognition finds and categorizes spans such as people, organizations, places, dates and quantities in text. In everyday terms, the application gives the service an input and receives an output that still needs checking against the real task.

## Why It Matters

Extract supplier names and invoice dates from procurement emails.

## How It Works Internally

1. Select the service, model/deployment and region for the task.
2. Authenticate and submit the correct input format.
3. The model returns category, text offsets and confidence; application logic may normalize or resolve entities afterward.
4. Validate output, handle errors and monitor safety, latency and cost.

## Visual Explanation

Concept map for **Named entity recognition**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure AI Services<br/>module: Language Services"] --> T(["Named entity recognition"])
  T --> D["What it is<br/>The model returns category, text<br/>offsets and confidence,<br/>application logic may normalize or<br/>resolve entities afterward."]
  T --> W["Why it matters<br/>Extract supplier names and invoice<br/>dates from procurement emails."]
  D --> E["Real example<br/>Extract supplier names and invoice<br/>dates from procurement emails."]
  D --> M["Watch out<br/>Assuming every detected entity is<br/>correctly resolved to a real-world<br/>identity."]
```

## Real-World Example

Extract supplier names and invoice dates from procurement emails.

## Common Mistakes

- Assuming every detected entity is correctly resolved to a real-world identity.
- Deploying without an evaluation set, identity controls and cost monitoring.

## Troubleshooting

**Likely issue:** Assuming every detected entity is correctly resolved to a real-world identity.

Check request ID, endpoint, API version, model deployment, role assignments, 429/4xx/5xx responses and service logs. Reproduce with a minimal safe input and compare against an expected labeled result.

## Interview Questions

### Q: Named entity recognition?
> level: Basic | type: Definition

Named entity recognition finds and categorizes spans such as people, organizations, places, dates and quantities in text.

### Q: How does it work internally?
> level: Intermediate | type: Definition

The model returns category, text offsets and confidence; application logic may normalize or resolve entities afterward.

### Q: Give a production use case and a risk.
> level: Advanced | type: Scenario-based

Extract supplier names and invoice dates from procurement emails. **Risk:** Assuming every detected entity is correctly resolved to a real-world identity.

## Check Your Understanding

<details>
<summary>What is the key risk with named entity recognition?</summary>

**Answer:** Assuming every detected entity is correctly resolved to a real-world identity.

</details>

## Practice

1. Test ambiguous company and product names and handle low confidence.
2. Write a test case for latency, correctness and safe failure handling.

## Summary

- Named entity recognition finds and categorizes spans such as people, organizations, places, dates and quantities in text.
- The model returns category, text offsets and confidence; application logic may normalize or resolve entities afterward.
- **Avoid:** Assuming every detected entity is correctly resolved to a real-world identity.
