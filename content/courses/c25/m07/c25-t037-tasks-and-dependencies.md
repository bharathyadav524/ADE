---
id: c25-t037
title: "Tasks and dependencies"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-databricks, tasks-and-dependencies]
objectives:
  - "Explain Tasks and dependencies in an interview."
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

**Tasks and dependencies**

## Short Interview Definition

Tasks form a dependency graph; downstream tasks wait for configured upstream outcomes.

## Technical Definition

Task dependencies determine DAG order; conditional tasks can branch; independent tasks may run concurrently.

## Detailed Explanation

Tasks form a dependency graph; downstream tasks wait for configured upstream outcomes. Task dependencies determine DAG order; conditional tasks can branch; independent tasks may run concurrently. In an enterprise implementation, define the owner, permissions, configuration and measurable success criteria before production rollout.

## Simple Explanation

Think of this as one part of a data platform workflow: tasks and dependencies leads to configure / authorize, then execute / evaluate, and finally observe / verify. Each step has a separate responsibility.

## Why It Matters

Run customers and products in parallel before a Gold join. Understanding tasks and dependencies helps you choose the right implementation and avoid avoidable production failures.

## How It Works Internally

1. Establish the required identity, input and configuration for tasks and dependencies.
2. Task dependencies determine DAG order; conditional tasks can branch; independent tasks may run concurrently.
3. Run or query the configured resource and inspect outputs, metrics or permissions.
4. Handle retries, failures and audit evidence before promoting to production.

## Visual Explanation

This diagram shows how **Tasks and dependencies** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  T1["ingest_bronze"] --> T3["build_silver"]
  T2["ingest_reference"] --> T3
  T3 --> T4["build_gold"]
  T4 --> T5["refresh_dashboard"]
  T3 -.->|"retry 2x, email on failure"| T3
```

## Real-World Example

Run customers and products in parallel before a Gold join.

## Common Mistakes

- Assuming tasks run in visual order without explicit dependencies.
- Skipping a representative test with production-like data and permissions.

## Troubleshooting

If tasks and dependencies behaves unexpectedly, check the exact exception and affected run, verify identities and configuration, then compare the observed output with the expected result. Specifically watch for: assuming tasks run in visual order without explicit dependencies.

## Interview Questions

### Q: Tasks and dependencies?
> level: Basic | type: Definition

Tasks form a dependency graph; downstream tasks wait for configured upstream outcomes.

### Q: What happens internally?
> level: Intermediate | type: Comparison

Task dependencies determine DAG order; conditional tasks can branch; independent tasks may run concurrently.

### Q: Describe a production use case and a risk.
> level: Advanced | type: Scenario-based

Use case: Run customers and products in parallel before a Gold join. Risk: Assuming tasks run in visual order without explicit dependencies.

## Check Your Understanding

<details>
<summary>What is the key production risk for tasks and dependencies?</summary>

**Answer:** Assuming tasks run in visual order without explicit dependencies.

</details>

## Practice

1. Sketch the data or control flow for tasks and dependencies.
2. Explain how you would test this scenario: Run customers and products in parallel before a Gold join.

## Summary

- Tasks form a dependency graph; downstream tasks wait for configured upstream outcomes.
- Task dependencies determine DAG order; conditional tasks can branch; independent tasks may run concurrently.
- Avoid: Assuming tasks run in visual order without explicit dependencies.
