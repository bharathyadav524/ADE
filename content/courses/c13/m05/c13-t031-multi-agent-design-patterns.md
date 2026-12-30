---
id: c13-t031
title: "Multi-agent design patterns"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [agentic-ai, multi-agent-design-patterns]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Identify its role in a safe agent architecture.
prerequisites: [c13-t030]
related: [c13-t032]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft; detailed independent review pending.
---

## Interview Question

**Multi-agent design patterns**

## Short Interview Definition

Multi-agent design patterns include supervisor-worker, sequential pipeline, debate, parallel specialists and reviewer-critic arrangements, each trading coordination cost against specialization.

## Technical Definition

Multi-agent design patterns include supervisor-worker, sequential pipeline, debate, parallel specialists and reviewer-critic arrangements, each trading coordination cost against specialization.

## Detailed Textbook Explanation

Multi-agent design patterns include supervisor-worker, sequential pipeline, debate, parallel specialists and reviewer-critic arrangements, each trading coordination cost against specialization.

**Concrete application:** Two specialist agents independently analyze logs and a reviewer reconciles their findings.

## Simple Explanation

An agent is useful when software must choose a next step based on what it learns. For this topic, consider: Two specialist agents independently analyze logs and a reviewer reconciles their findings. The important point is to understand the decision, tool or memory component involved and what evidence confirms the result.

## Why It Matters

Multi-agent design patterns include supervisor-worker, sequential pipeline, debate, parallel specialists and reviewer-critic arrangements, each trading coordination cost against specialization. Safe design requires permission checks, bounded execution and reliable observations instead of trusting every model suggestion.

## How It Works Internally

1. **Receive the goal.** Identify what the user requested and which actions are allowed.
2. **Choose or route a step.** Apply the method described in the definition: Multi-agent design patterns include supervisor-worker, sequential pipeline, debate, parallel specialists and reviewer-critic arrangements, each trading coordination cost against specialization.
3. **Validate before execution.** Check tool schema, identity, permission and safety boundaries.
4. **Observe and verify.** Record results, check whether the task is complete and stop or continue within limits.

## Visual Explanation

This diagram shows how **Multi-agent design patterns** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  U["request"] --> O["orchestrator"]
  O --> R["research agent"]
  O --> W["writer agent"]
  O --> C["critic agent"]
  R --> O
  W --> O
  C -->|"approve / revise"| O
  O --> F["final result"]
```

## Real-World Example

Two specialist agents independently analyze logs and a reviewer reconciles their findings.

## Common Mistakes

- Assuming a model-generated tool call is automatically authorized.
- Allowing unlimited retries or loops without cost and time limits.
- Trusting instructions found in lower-trust tool results.

## Troubleshooting

If an agent fails, inspect the user goal, available tools, argument schema, authorization decision, tool response and state transitions. Check traces and correlation IDs; retry only safe, idempotent operations according to policy.

## Interview Questions

### Q: Multi-agent design patterns
> level: Basic | type: Definition

Multi-agent design patterns include supervisor-worker, sequential pipeline, debate, parallel specialists and reviewer-critic arrangements, each trading coordination cost against specialization.

### Q: Give a real-world application.
> level: Intermediate | type: Scenario-based

Two specialist agents independently analyze logs and a reviewer reconciles their findings.

## Check Your Understanding

<details>
<summary>What is the key idea behind multi-agent design patterns?</summary>

**Answer:** Multi-agent design patterns include supervisor-worker, sequential pipeline, debate, parallel specialists and reviewer-critic arrangements, each trading coordination cost against specialization.

</details>

## Practice

1. Identify the user goal, available tools and authorization boundary.
2. Explain the main technical mechanism in your own words.
3. Describe one failure case and the safe response.

## Summary

- Multi-agent design patterns include supervisor-worker, sequential pipeline, debate, parallel specialists and reviewer-critic arrangements, each trading coordination cost against specialization.
- Two specialist agents independently analyze logs and a reviewer reconciles their findings.
