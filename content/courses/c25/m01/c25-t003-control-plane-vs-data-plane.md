---
id: c25-t003
title: "Control plane vs data plane"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-databricks, control-plane-vs-data-plane]
objectives:
  - "Explain Control plane vs data plane in an interview."
  - "Describe the implementation and operational risks."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Initial topic-specific review draft.
---

## Interview Question

**Control plane vs data plane**

## Short Interview Definition

The control plane manages workspace services, notebooks and job scheduling; the data plane executes workloads and accesses data.

## Technical Definition

Compute in the data plane processes Spark tasks; governance and control-plane services coordinate work.

## Detailed Explanation

The control plane manages workspace services, notebooks and job scheduling; the data plane executes workloads and accesses data. Compute in the data plane processes Spark tasks; governance and control-plane services coordinate work. In an enterprise implementation, define the owner, permissions, configuration and measurable success criteria before production rollout.

## Simple Explanation

Think of this as one part of a data platform workflow: workspace ui / api leads to control plane, then data plane: driver + workers, and finally adls / delta. Each step has a separate responsibility.

## Why It Matters

Diagnose a job failure by distinguishing workspace/API issues from worker network or storage issues. Understanding control plane vs data plane helps you choose the right implementation and avoid avoidable production failures.

## How It Works Internally

1. Establish the required identity, input and configuration for control plane vs data plane.
2. Compute in the data plane processes Spark tasks; governance and control-plane services coordinate work.
3. Run or query the configured resource and inspect outputs, metrics or permissions.
4. Handle retries, failures and audit evidence before promoting to production.

## Visual Explanation

This diagram shows how **Control plane vs data plane** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  subgraph CP["Control plane (Databricks managed)"]
    UI["workspace UI, notebooks, jobs scheduler"]
    UC["Unity Catalog"]
  end
  subgraph DP["Compute plane (your subscription / serverless)"]
    CL["clusters: driver + workers"]
  end
  UI --> CL
  UC -.-> CL
  CL --> ADLS[("ADLS Gen2: Delta tables")]
```

## Real-World Example

Diagnose a job failure by distinguishing workspace/API issues from worker network or storage issues.

## Common Mistakes

- Assuming all data always travels through the control plane.
- Skipping a representative test with production-like data and permissions.

## Troubleshooting

If control plane vs data plane behaves unexpectedly, check the exact exception and affected run, verify identities and configuration, then compare the observed output with the expected result. Specifically watch for: assuming all data always travels through the control plane.

## Interview Questions

### Q: Control plane vs data plane?
> level: Basic | type: Definition

The control plane manages workspace services, notebooks and job scheduling; the data plane executes workloads and accesses data.

### Q: What happens internally?
> level: Intermediate | type: Definition

Compute in the data plane processes Spark tasks; governance and control-plane services coordinate work.

### Q: Describe a production use case and a risk.
> level: Advanced | type: Scenario-based

Use case: Diagnose a job failure by distinguishing workspace/API issues from worker network or storage issues. Risk: Assuming all data always travels through the control plane.

## Check Your Understanding

<details>
<summary>What is the key production risk for control plane vs data plane?</summary>

**Answer:** Assuming all data always travels through the control plane.

</details>

## Practice

1. Sketch the data or control flow for control plane vs data plane.
2. Explain how you would test this scenario: Diagnose a job failure by distinguishing workspace/API issues from worker network or storage issues.

## Summary

- The control plane manages workspace services, notebooks and job scheduling; the data plane executes workloads and accesses data.
- Compute in the data plane processes Spark tasks; governance and control-plane services coordinate work.
- Avoid: Assuming all data always travels through the control plane.
