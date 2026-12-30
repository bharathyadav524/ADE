---
id: c30-t010
title: "Rate limits and tokens"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-ai, rate-limits-and-tokens]
objectives:
  - "Explain Rate limits and tokens in an interview."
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

**Rate limits and tokens**

## Short Interview Definition

Rate limits constrain model requests and token throughput, commonly expressed as RPM and TPM depending on deployment.

## Technical Definition

Large prompts consume token budget; HTTP 429 signals throttling; exponential backoff with jitter and request shaping improve reliability.

## Detailed Explanation

**Concept:** Rate limits constrain model requests and token throughput, commonly expressed as RPM and TPM depending on deployment.

**Internal process:** Large prompts consume token budget; HTTP 429 signals throttling; exponential backoff with jitter and request shaping improve reliability.

**When it is useful:** Queue chat requests and limit concurrent workers under deployment TPM.

**What to verify:** Retrying every 429 immediately and causing a retry storm.

## Simple Explanation

Rate limits constrain model requests and token throughput, commonly expressed as RPM and TPM depending on deployment. In everyday terms, the application gives the service an input and receives an output that still needs checking against the real task.

## Why It Matters

Queue chat requests and limit concurrent workers under deployment TPM.

## How It Works Internally

1. Select the service, model/deployment and region for the task.
2. Authenticate and submit the correct input format.
3. Large prompts consume token budget; HTTP 429 signals throttling; exponential backoff with jitter and request shaping improve reliability.
4. Validate output, handle errors and monitor safety, latency and cost.

## Visual Explanation

This diagram shows how **Rate limits and tokens** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  C["client"] --> TB{"token bucket: tokens left?"}
  TB -->|"yes"| API["process request"]
  TB -->|"no"| E["429 Too Many Requests + Retry-After"]
  REF["refill N tokens per second"] -.-> TB
```

## Real-World Example

Queue chat requests and limit concurrent workers under deployment TPM.

## Platform Syntax Reference

```text
429 handling: exponential backoff + jitter; cap concurrency; respect retry-after when returned
```

**Not executed:** Illustrative reference. Adapt API version, deployment, SDK and credentials.

## Common Mistakes

- Retrying every 429 immediately and causing a retry storm.
- Deploying without an evaluation set, identity controls and cost monitoring.

## Troubleshooting

**Likely issue:** Retrying every 429 immediately and causing a retry storm.

Check request ID, endpoint, API version, model deployment, role assignments, 429/4xx/5xx responses and service logs. Reproduce with a minimal safe input and compare against an expected labeled result.

## Interview Questions

### Q: Rate limits and tokens?
> level: Basic | type: Definition

Rate limits constrain model requests and token throughput, commonly expressed as RPM and TPM depending on deployment.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Large prompts consume token budget; HTTP 429 signals throttling; exponential backoff with jitter and request shaping improve reliability.

### Q: Give a production use case and a risk.
> level: Advanced | type: Scenario-based

Queue chat requests and limit concurrent workers under deployment TPM. **Risk:** Retrying every 429 immediately and causing a retry storm.

## Check Your Understanding

<details>
<summary>What is the key risk with rate limits and tokens?</summary>

**Answer:** Retrying every 429 immediately and causing a retry storm.

</details>

## Practice

1. Compute estimated TPM from peak requests and average prompt/completion tokens.
2. Write a test case for latency, correctness and safe failure handling.

## Summary

- Rate limits constrain model requests and token throughput, commonly expressed as RPM and TPM depending on deployment.
- Large prompts consume token budget; HTTP 429 signals throttling; exponential backoff with jitter and request shaping improve reliability.
- **Avoid:** Retrying every 429 immediately and causing a retry storm.
