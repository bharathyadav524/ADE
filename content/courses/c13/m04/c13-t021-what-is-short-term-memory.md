---
id: c13-t021
title: "What is short-term memory?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [agentic-ai, what-is-short-term-memory]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Identify its role in a safe agent architecture.
prerequisites: [c13-t020]
related: [c13-t022]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is short-term memory?**

## Short Interview Definition

Short-term memory is the context and state retained for the current interaction or task, often including recent messages, tool outputs and temporary variables.

## Technical Definition

Short-term memory is the context and state retained for the current interaction or task, often including recent messages, tool outputs and temporary variables.

## Detailed Textbook Explanation

Short-term memory is the context and state retained for the current interaction or task, often including recent messages, tool outputs and temporary variables.

**Concrete application:** An agent remembers which diagnostic step has already been completed.

## Simple Explanation

An agent is useful when software must choose a next step based on what it learns. For this topic, consider: An agent remembers which diagnostic step has already been completed. The important point is to understand the decision, tool or memory component involved and what evidence confirms the result.

## Why It Matters

Short-term memory is the context and state retained for the current interaction or task, often including recent messages, tool outputs and temporary variables. Safe design requires permission checks, bounded execution and reliable observations instead of trusting every model suggestion.

## How It Works Internally

1. **Receive the goal.** Identify what the user requested and which actions are allowed.
2. **Choose or route a step.** Apply the method described in the definition: Short-term memory is the context and state retained for the current interaction or task, often including recent messages, tool outputs and temporary variables.
3. **Validate before execution.** Check tool schema, identity, permission and safety boundaries.
4. **Observe and verify.** Record results, check whether the task is complete and stop or continue within limits.

## Visual Explanation

This diagram shows how **What is short-term memory?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  ST["short-term: current conversation"] --> AG["agent"]
  LT[("long-term: vector store of past facts")] --> AG
  AG --> SUM["summarize old turns to save tokens"]
  SUM --> LT
```

## Real-World Example

An agent remembers which diagnostic step has already been completed.

## Common Mistakes

- Assuming a model-generated tool call is automatically authorized.
- Allowing unlimited retries or loops without cost and time limits.
- Trusting instructions found in lower-trust tool results.

## Troubleshooting

If an agent fails, inspect the user goal, available tools, argument schema, authorization decision, tool response and state transitions. Check traces and correlation IDs; retry only safe, idempotent operations according to policy.

## Interview Questions

### Q: What is short-term memory?
> level: Basic | type: Definition

Short-term memory is the context and state retained for the current interaction or task, often including recent messages, tool outputs and temporary variables.

### Q: Give a real-world application.
> level: Intermediate | type: Scenario-based

An agent remembers which diagnostic step has already been completed.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is short-term memory?</summary>

**Answer:** Short-term memory is the context and state retained for the current interaction or task, often including recent messages, tool outputs and temporary variables.

</details>

## Practice

1. Identify the user goal, available tools and authorization boundary.
2. Explain the main technical mechanism in your own words.
3. Describe one failure case and the safe response.

## Summary

- Short-term memory is the context and state retained for the current interaction or task, often including recent messages, tool outputs and temporary variables.
- An agent remembers which diagnostic step has already been completed.
