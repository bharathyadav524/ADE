---
id: c13-t004
title: "Components of an agent"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [agentic-ai, components-of-an-agent]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Identify its role in a safe agent architecture.
prerequisites: [c13-t003]
related: [c13-t005]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft; detailed independent review pending.
---

## Interview Question

**Components of an agent**

## Short Interview Definition

An agent system typically combines an instruction or policy layer, model, tool registry, state, memory, execution controller, observations and safety checks.

## Technical Definition

An agent system typically combines an instruction or policy layer, model, tool registry, state, memory, execution controller, observations and safety checks.

## Detailed Textbook Explanation

An agent system typically combines an instruction or policy layer, model, tool registry, state, memory, execution controller, observations and safety checks.

**Concrete application:** A tool-using assistant has a model for selecting actions and an API gateway for enforcing permissions.

## Simple Explanation

An agent is useful when software must choose a next step based on what it learns. For this topic, consider: A tool-using assistant has a model for selecting actions and an API gateway for enforcing permissions. The important point is to understand the decision, tool or memory component involved and what evidence confirms the result.

## Why It Matters

An agent system typically combines an instruction or policy layer, model, tool registry, state, memory, execution controller, observations and safety checks. Safe design requires permission checks, bounded execution and reliable observations instead of trusting every model suggestion.

## How It Works Internally

1. **Receive the goal.** Identify what the user requested and which actions are allowed.
2. **Choose or route a step.** Apply the method described in the definition: An agent system typically combines an instruction or policy layer, model, tool registry, state, memory, execution controller, observations and safety checks.
3. **Validate before execution.** Check tool schema, identity, permission and safety boundaries.
4. **Observe and verify.** Record results, check whether the task is complete and stop or continue within limits.

## Visual Explanation

Concept map for **Components of an agent**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["AI Agents & Agentic AI<br/>module: Agent Fundamentals"] --> T(["Components of an agent"])
  T --> D["What it is<br/>An agent system typically combines<br/>an instruction or policy layer,<br/>model, tool registry, state,<br/>memory, execution ..."]
  T --> W["Why it matters<br/>An agent system typically combines<br/>an instruction or policy layer,<br/>model, tool registry, state ..."]
  D --> E["Real example<br/>A tool-using assistant has a model<br/>for selecting actions and an API<br/>gateway for enforcing permissions."]
  D --> M["Watch out<br/>Assuming a model-generated tool<br/>call is automatically authorized."]
```

## Real-World Example

A tool-using assistant has a model for selecting actions and an API gateway for enforcing permissions.

## Common Mistakes

- Assuming a model-generated tool call is automatically authorized.
- Allowing unlimited retries or loops without cost and time limits.
- Trusting instructions found in lower-trust tool results.

## Troubleshooting

If an agent fails, inspect the user goal, available tools, argument schema, authorization decision, tool response and state transitions. Check traces and correlation IDs; retry only safe, idempotent operations according to policy.

## Interview Questions

### Q: Components of an agent
> level: Basic | type: Definition

An agent system typically combines an instruction or policy layer, model, tool registry, state, memory, execution controller, observations and safety checks.

### Q: Give a real-world application.
> level: Intermediate | type: Scenario-based

A tool-using assistant has a model for selecting actions and an API gateway for enforcing permissions.

## Check Your Understanding

<details>
<summary>What is the key idea behind components of an agent?</summary>

**Answer:** An agent system typically combines an instruction or policy layer, model, tool registry, state, memory, execution controller, observations and safety checks.

</details>

## Practice

1. Identify the user goal, available tools and authorization boundary.
2. Explain the main technical mechanism in your own words.
3. Describe one failure case and the safe response.

## Summary

- An agent system typically combines an instruction or policy layer, model, tool registry, state, memory, execution controller, observations and safety checks.
- A tool-using assistant has a model for selecting actions and an API gateway for enforcing permissions.
