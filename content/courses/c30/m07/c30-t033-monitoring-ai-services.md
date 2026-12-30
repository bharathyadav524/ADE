---
id: c30-t033
title: "Monitoring AI services"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai, monitoring-ai-services]
objectives:
  - "Explain Monitoring AI services in an interview."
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

**Monitoring AI services**

## Short Interview Definition

Monitoring AI services combines service availability, latency, token usage, costs, safety events and answer quality.

## Technical Definition

Send metrics and diagnostics to Azure Monitor/Application Insights where supported; correlate requests without logging sensitive prompts by default.

## Detailed Explanation

**Concept:** Monitoring AI services combines service availability, latency, token usage, costs, safety events and answer quality.

**Internal process:** Send metrics and diagnostics to Azure Monitor/Application Insights where supported; correlate requests without logging sensitive prompts by default.

**When it is useful:** Alert when p95 inference latency exceeds 4 seconds or token cost spikes.

**What to verify:** Monitoring only HTTP 200 while response quality and spend deteriorate.

## Simple Explanation

Monitoring AI services combines service availability, latency, token usage, costs, safety events and answer quality. In everyday terms, the application gives the service an input and receives an output that still needs checking against the real task.

## Why It Matters

Alert when p95 inference latency exceeds 4 seconds or token cost spikes.

## How It Works Internally

1. Select the service, model/deployment and region for the task.
2. Authenticate and submit the correct input format.
3. Send metrics and diagnostics to Azure Monitor/Application Insights where supported; correlate requests without logging sensitive prompts by default.
4. Validate output, handle errors and monitor safety, latency and cost.

## Visual Explanation

Concept map for **Monitoring AI services**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure AI Services<br/>module: Building with Azure AI"] --> T(["Monitoring AI services"])
  T --> D["What it is<br/>Send metrics and diagnostics to<br/>Azure Monitor/Application Insights<br/>where supported, correlate<br/>requests without logging ..."]
  T --> W["Why it matters<br/>Alert when p95 inference latency<br/>exceeds 4 seconds or token cost<br/>spikes."]
  D --> E["Real example<br/>Alert when p95 inference latency<br/>exceeds 4 seconds or token cost<br/>spikes."]
  D --> M["Watch out<br/>Monitoring only HTTP 200 while<br/>response quality and spend<br/>deteriorate."]
```

## Real-World Example

Alert when p95 inference latency exceeds 4 seconds or token cost spikes.

## Platform Syntax Reference

```text
Monitor: request_id | deployment | p95 latency | 429 rate | tokens | cost | safety outcome
```

**Not executed:** Illustrative reference. Adapt API version, deployment, SDK and credentials.

## Common Mistakes

- Monitoring only HTTP 200 while response quality and spend deteriorate.
- Deploying without an evaluation set, identity controls and cost monitoring.

## Troubleshooting

**Likely issue:** Monitoring only HTTP 200 while response quality and spend deteriorate.

Check request ID, endpoint, API version, model deployment, role assignments, 429/4xx/5xx responses and service logs. Reproduce with a minimal safe input and compare against an expected labeled result.

## Interview Questions

### Q: Monitoring AI services?
> level: Basic | type: Definition

Monitoring AI services combines service availability, latency, token usage, costs, safety events and answer quality.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Send metrics and diagnostics to Azure Monitor/Application Insights where supported; correlate requests without logging sensitive prompts by default.

### Q: Give a production use case and a risk.
> level: Advanced | type: Scenario-based

Alert when p95 inference latency exceeds 4 seconds or token cost spikes. **Risk:** Monitoring only HTTP 200 while response quality and spend deteriorate.

## Check Your Understanding

<details>
<summary>What is the key risk with monitoring ai services?</summary>

**Answer:** Monitoring only HTTP 200 while response quality and spend deteriorate.

</details>

## Practice

1. Create a dashboard with error rate, p95 latency, tokens, cost and groundedness sample scores.
2. Write a test case for latency, correctness and safe failure handling.

## Summary

- Monitoring AI services combines service availability, latency, token usage, costs, safety events and answer quality.
- Send metrics and diagnostics to Azure Monitor/Application Insights where supported; correlate requests without logging sensitive prompts by default.
- **Avoid:** Monitoring only HTTP 200 while response quality and spend deteriorate.
