---
id: c13-t041
title: "What are checkpoints?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [agentic-ai, what-are-checkpoints]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Identify its role in a safe agent architecture.
prerequisites: [c13-t040]
related: [c13-t042]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft; detailed independent review pending.
---

## Interview Question

**What are checkpoints?**

## Short Interview Definition

A checkpoint is a persisted snapshot of workflow state that supports resuming, auditing or recovering after interruptions.

## Technical Definition

A checkpoint is a persisted snapshot of workflow state that supports resuming, auditing or recovering after interruptions.

## Detailed Textbook Explanation

A checkpoint is a persisted snapshot of workflow state that supports resuming, auditing or recovering after interruptions.

**Concrete application:** Save the current tool result and next step before a long-running agent pauses.

## Simple Explanation

An agent is useful when software must choose a next step based on what it learns. For this topic, consider: Save the current tool result and next step before a long-running agent pauses. The important point is to understand the decision, tool or memory component involved and what evidence confirms the result.

## Why It Matters

A checkpoint is a persisted snapshot of workflow state that supports resuming, auditing or recovering after interruptions. Safe design requires permission checks, bounded execution and reliable observations instead of trusting every model suggestion.

## How It Works Internally

1. **Receive the goal.** Identify what the user requested and which actions are allowed.
2. **Choose or route a step.** Apply the method described in the definition: A checkpoint is a persisted snapshot of workflow state that supports resuming, auditing or recovering after interruptions.
3. **Validate before execution.** Check tool schema, identity, permission and safety boundaries.
4. **Observe and verify.** Record results, check whether the task is complete and stop or continue within limits.

## Visual Explanation

This diagram shows how **What are checkpoints?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["Kafka / Event Hubs / files"] --> RS["readStream"] --> TR["transform"] --> WS["writeStream"]
  WS --> SINK[("Delta table")]
  WS --> CP[("checkpoint<br/>offsets + state")]
  T["trigger: every 1 min / availableNow"] -.-> WS
```

## Real-World Example

Save the current tool result and next step before a long-running agent pauses.

## Practical Implementation

This is a small **local demonstration** using Python's standard library. It does not invoke an actual model or cloud tool.

```python
state={"step":"validated","ticket":"INC-42"}
print(state.copy())
```

## Expected Output

```text
{'step': 'validated', 'ticket': 'INC-42'}
```

The output was verified by executing the code.

## Common Mistakes

- Assuming a model-generated tool call is automatically authorized.
- Allowing unlimited retries or loops without cost and time limits.
- Trusting instructions found in lower-trust tool results.

## Troubleshooting

If an agent fails, inspect the user goal, available tools, argument schema, authorization decision, tool response and state transitions. Check traces and correlation IDs; retry only safe, idempotent operations according to policy.

## Interview Questions

### Q: What are checkpoints?
> level: Basic | type: Definition

A checkpoint is a persisted snapshot of workflow state that supports resuming, auditing or recovering after interruptions.

### Q: Give a real-world application.
> level: Intermediate | type: Scenario-based

Save the current tool result and next step before a long-running agent pauses.

## Check Your Understanding

<details>
<summary>What is the key idea behind what are checkpoints?</summary>

**Answer:** A checkpoint is a persisted snapshot of workflow state that supports resuming, auditing or recovering after interruptions.

</details>

## Practice

1. Identify the user goal, available tools and authorization boundary.
2. Explain the main technical mechanism in your own words.
3. Describe one failure case and the safe response.

## Summary

- A checkpoint is a persisted snapshot of workflow state that supports resuming, auditing or recovering after interruptions.
- Save the current tool result and next step before a long-running agent pauses.
