---
id: c13-t001
title: "What is an AI agent?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [agentic-ai, what-is-an-ai-agent]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Identify its role in a safe agent architecture.
prerequisites: []
related: [c13-t002]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is an AI agent?**

## Short Interview Definition

An AI agent is a software system that uses a model or decision policy to select steps, invoke authorized tools, observe results and pursue a defined goal within controlled boundaries.

## Technical Definition

An AI agent is a software system that uses a model or decision policy to select steps, invoke authorized tools, observe results and pursue a defined goal within controlled boundaries.

## Detailed Textbook Explanation

An AI agent is a software system that uses a model or decision policy to select steps, invoke authorized tools, observe results and pursue a defined goal within controlled boundaries.

**Concrete application:** An IT assistant retrieves a user profile and checks a ticket status before answering.

## Simple Explanation

An agent is useful when software must choose a next step based on what it learns. For this topic, consider: An IT assistant retrieves a user profile and checks a ticket status before answering. The important point is to understand the decision, tool or memory component involved and what evidence confirms the result.

## Why It Matters

An AI agent is a software system that uses a model or decision policy to select steps, invoke authorized tools, observe results and pursue a defined goal within controlled boundaries. Safe design requires permission checks, bounded execution and reliable observations instead of trusting every model suggestion.

## How It Works Internally

1. **Receive the goal.** Identify what the user requested and which actions are allowed.
2. **Choose or route a step.** Apply the method described in the definition: An AI agent is a software system that uses a model or decision policy to select steps, invoke authorized tools, observe results and pursue a defined goal within controlled boundaries.
3. **Validate before execution.** Check tool schema, identity, permission and safety boundaries.
4. **Observe and verify.** Record results, check whether the task is complete and stop or continue within limits.

## Visual Explanation

This diagram shows how **What is an AI agent?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  G["goal"] --> T["think / plan"]
  T --> ACT["call tool"]
  ACT --> OBS["observe result"]
  OBS --> CHK{"goal met?"}
  CHK -->|"no"| T
  CHK -->|"yes"| ANS["final answer"]
  MEM[("memory")] -.-> T
```

## Real-World Example

An IT assistant retrieves a user profile and checks a ticket status before answering.

## Common Mistakes

- Assuming a model-generated tool call is automatically authorized.
- Allowing unlimited retries or loops without cost and time limits.
- Trusting instructions found in lower-trust tool results.

## Troubleshooting

If an agent fails, inspect the user goal, available tools, argument schema, authorization decision, tool response and state transitions. Check traces and correlation IDs; retry only safe, idempotent operations according to policy.

## Interview Questions

### Q: What is an AI agent?
> level: Basic | type: Definition

An AI agent is a software system that uses a model or decision policy to select steps, invoke authorized tools, observe results and pursue a defined goal within controlled boundaries.

### Q: Give a real-world application.
> level: Intermediate | type: Scenario-based

An IT assistant retrieves a user profile and checks a ticket status before answering.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is an ai agent?</summary>

**Answer:** An AI agent is a software system that uses a model or decision policy to select steps, invoke authorized tools, observe results and pursue a defined goal within controlled boundaries.

</details>

## Practice

1. Identify the user goal, available tools and authorization boundary.
2. Explain the main technical mechanism in your own words.
3. Describe one failure case and the safe response.

## Summary

- An AI agent is a software system that uses a model or decision policy to select steps, invoke authorized tools, observe results and pursue a defined goal within controlled boundaries.
- An IT assistant retrieves a user profile and checks a ticket status before answering.
