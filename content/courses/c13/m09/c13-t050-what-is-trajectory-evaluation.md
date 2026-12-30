---
id: c13-t050
title: "What is trajectory evaluation?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [agentic-ai, what-is-trajectory-evaluation]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Identify its role in a safe agent architecture.
prerequisites: [c13-t049]
related: [c13-t051]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is trajectory evaluation?**

## Short Interview Definition

Trajectory evaluation inspects the sequence of agent actions and observations, checking whether tool choices, permissions, intermediate states and final outcomes follow expected behavior.

## Technical Definition

Trajectory evaluation inspects the sequence of agent actions and observations, checking whether tool choices, permissions, intermediate states and final outcomes follow expected behavior.

## Detailed Textbook Explanation

Trajectory evaluation inspects the sequence of agent actions and observations, checking whether tool choices, permissions, intermediate states and final outcomes follow expected behavior.

**Concrete application:** A run that eventually answers correctly may still fail if it accessed an unauthorized tool.

## Simple Explanation

An agent is useful when software must choose a next step based on what it learns. For this topic, consider: A run that eventually answers correctly may still fail if it accessed an unauthorized tool. The important point is to understand the decision, tool or memory component involved and what evidence confirms the result.

## Why It Matters

Trajectory evaluation inspects the sequence of agent actions and observations, checking whether tool choices, permissions, intermediate states and final outcomes follow expected behavior. Safe design requires permission checks, bounded execution and reliable observations instead of trusting every model suggestion.

## How It Works Internally

1. **Receive the goal.** Identify what the user requested and which actions are allowed.
2. **Choose or route a step.** Apply the method described in the definition: Trajectory evaluation inspects the sequence of agent actions and observations, checking whether tool choices, permissions, intermediate states and final outcomes follow expected behavior.
3. **Validate before execution.** Check tool schema, identity, permission and safety boundaries.
4. **Observe and verify.** Record results, check whether the task is complete and stop or continue within limits.

## Visual Explanation

Concept map for **What is trajectory evaluation?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["AI Agents & Agentic AI<br/>module: Agent Evaluation & Production"] --> T(["What is trajectory<br/>evaluation?"])
  T --> D["What it is<br/>Trajectory evaluation inspects the<br/>sequence of agent actions and<br/>observations, checking whether<br/>tool choices ..."]
  T --> W["Why it matters<br/>Trajectory evaluation inspects the<br/>sequence of agent actions and<br/>observations, checking whether ..."]
  D --> E["Real example<br/>A run that eventually answers<br/>correctly may still fail if it<br/>accessed an unauthorized tool."]
  D --> M["Watch out<br/>Assuming a model-generated tool<br/>call is automatically authorized."]
```

## Real-World Example

A run that eventually answers correctly may still fail if it accessed an unauthorized tool.

## Common Mistakes

- Assuming a model-generated tool call is automatically authorized.
- Allowing unlimited retries or loops without cost and time limits.
- Trusting instructions found in lower-trust tool results.

## Troubleshooting

If an agent fails, inspect the user goal, available tools, argument schema, authorization decision, tool response and state transitions. Check traces and correlation IDs; retry only safe, idempotent operations according to policy.

## Interview Questions

### Q: What is trajectory evaluation?
> level: Basic | type: Definition

Trajectory evaluation inspects the sequence of agent actions and observations, checking whether tool choices, permissions, intermediate states and final outcomes follow expected behavior.

### Q: Give a real-world application.
> level: Intermediate | type: Scenario-based

A run that eventually answers correctly may still fail if it accessed an unauthorized tool.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is trajectory evaluation?</summary>

**Answer:** Trajectory evaluation inspects the sequence of agent actions and observations, checking whether tool choices, permissions, intermediate states and final outcomes follow expected behavior.

</details>

## Practice

1. Identify the user goal, available tools and authorization boundary.
2. Explain the main technical mechanism in your own words.
3. Describe one failure case and the safe response.

## Summary

- Trajectory evaluation inspects the sequence of agent actions and observations, checking whether tool choices, permissions, intermediate states and final outcomes follow expected behavior.
- A run that eventually answers correctly may still fail if it accessed an unauthorized tool.
