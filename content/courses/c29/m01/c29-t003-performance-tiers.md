---
id: c29-t003
title: "Performance tiers"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, performance-tiers]
objectives:
  - "Explain Performance tiers clearly in an interview."
  - "Choose the right Azure service and validate it in production."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Topic-specific course review draft.
---
## Interview Question

**Performance tiers**

## Short Interview Definition

Standard storage is HDD-backed and optimized for general capacity; premium options use SSD-backed infrastructure for lower latency.

## Technical Definition

Premium options vary by service (premium block blobs, file shares and page blobs), with different billing models.

## Detailed Explanation

**What it means:** Standard storage is HDD-backed and optimized for general capacity; premium options use SSD-backed infrastructure for lower latency.

**What happens under the hood:** Premium options vary by service (premium block blobs, file shares and page blobs), with different billing models.

**When to use it:** Use standard Hot for a large raw data lake; premium files for high-IOPS shared application files.

**Design trade-off:** Paying premium rates for cold analytical archives without a latency requirement.

## Simple Explanation

Think about the job the service must do. Standard storage is HDD-backed and optimized for general capacity; premium options use SSD-backed infrastructure for lower latency. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

Use standard Hot for a large raw data lake; premium files for high-IOPS shared application files. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. Premium options vary by service (premium block blobs, file shares and page blobs), with different billing models.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

Concept map for **Performance tiers**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Storage & Databases<br/>module: Azure Storage Account"] --> T(["Performance tiers"])
  T --> D["What it is<br/>Premium options vary by service<br/>(premium block blobs, file shares<br/>and page blobs), with different<br/>billing models."]
  T --> W["Why it matters<br/>Use standard Hot for a large raw<br/>data lake, premium files for<br/>high-IOPS shared application<br/>files."]
  D --> E["Real example<br/>Use standard Hot for a large raw<br/>data lake, premium files for<br/>high-IOPS shared application<br/>files."]
  D --> M["Watch out<br/>Paying premium rates for cold<br/>analytical archives without a<br/>latency requirement."]
```

## Real-World Example

Use standard Hot for a large raw data lake; premium files for high-IOPS shared application files.

## Common Mistakes

- Paying premium rates for cold analytical archives without a latency requirement.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Paying premium rates for cold analytical archives without a latency requirement.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: Performance tiers?
> level: Basic | type: Definition

Standard storage is HDD-backed and optimized for general capacity; premium options use SSD-backed infrastructure for lower latency.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Premium options vary by service (premium block blobs, file shares and page blobs), with different billing models.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

Use standard Hot for a large raw data lake; premium files for high-IOPS shared application files. **Risk:** Paying premium rates for cold analytical archives without a latency requirement.

## Check Your Understanding

<details>
<summary>What is the key pitfall with performance tiers?</summary>

**Answer:** Paying premium rates for cold analytical archives without a latency requirement.

</details>

## Practice

1. Benchmark p95 latency, transactions and monthly cost for a sample workload.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- Standard storage is HDD-backed and optimized for general capacity; premium options use SSD-backed infrastructure for lower latency.
- Premium options vary by service (premium block blobs, file shares and page blobs), with different billing models.
- **Avoid:** Paying premium rates for cold analytical archives without a latency requirement.
