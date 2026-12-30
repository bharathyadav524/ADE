---
id: c13-t006
title: "When should you use an agent?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [agentic-ai, when-should-you-use-an-agent]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Identify its role in a safe agent architecture.
prerequisites: [c13-t005]
related: [c13-t007]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft; detailed independent review pending.
---

## Interview Question

**When should you use an agent?**

## Short Interview Definition

Agents are appropriate when a task requires choosing among multiple authorized actions based on changing observations; a deterministic workflow is usually preferable for simple predictable processes.

## Technical Definition

Agents are appropriate when a task requires choosing among multiple authorized actions based on changing observations; a deterministic workflow is usually preferable for simple predictable processes.

## Detailed Textbook Explanation

Agents are appropriate when a task requires choosing among multiple authorized actions based on changing observations; a deterministic workflow is usually preferable for simple predictable processes.

**Concrete application:** Use a fixed approval workflow for software installation, not an unrestricted autonomous agent.

## Simple Explanation

An agent is useful when software must choose a next step based on what it learns. For this topic, consider: Use a fixed approval workflow for software installation, not an unrestricted autonomous agent. The important point is to understand the decision, tool or memory component involved and what evidence confirms the result.

## Why It Matters

Agents are appropriate when a task requires choosing among multiple authorized actions based on changing observations; a deterministic workflow is usually preferable for simple predictable processes. Safe design requires permission checks, bounded execution and reliable observations instead of trusting every model suggestion.

## How It Works Internally

1. **Receive the goal.** Identify what the user requested and which actions are allowed.
2. **Choose or route a step.** Apply the method described in the definition: Agents are appropriate when a task requires choosing among multiple authorized actions based on changing observations; a deterministic workflow is usually preferable for simple predictable processes.
3. **Validate before execution.** Check tool schema, identity, permission and safety boundaries.
4. **Observe and verify.** Record results, check whether the task is complete and stop or continue within limits.

## Visual Explanation

Concept map for **When should you use an agent?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["AI Agents & Agentic AI<br/>module: Agent Fundamentals"] --> T(["When should you use an<br/>agent?"])
  T --> D["What it is<br/>Agents are appropriate when a task<br/>requires choosing among multiple<br/>authorized actions based on<br/>changing observations ..."]
  T --> W["Why it matters<br/>Agents are appropriate when a task<br/>requires choosing among multiple<br/>authorized actions based on ..."]
  D --> E["Real example<br/>Use a fixed approval workflow for<br/>software installation, not an<br/>unrestricted autonomous agent."]
  D --> M["Watch out<br/>Assuming a model-generated tool<br/>call is automatically authorized."]
```

## Real-World Example

Use a fixed approval workflow for software installation, not an unrestricted autonomous agent.

## Common Mistakes

- Assuming a model-generated tool call is automatically authorized.
- Allowing unlimited retries or loops without cost and time limits.
- Trusting instructions found in lower-trust tool results.

## Troubleshooting

If an agent fails, inspect the user goal, available tools, argument schema, authorization decision, tool response and state transitions. Check traces and correlation IDs; retry only safe, idempotent operations according to policy.

## Interview Questions

### Q: When should you use an agent?
> level: Basic | type: Definition

Agents are appropriate when a task requires choosing among multiple authorized actions based on changing observations; a deterministic workflow is usually preferable for simple predictable processes.

### Q: Give a real-world application.
> level: Intermediate | type: Scenario-based

Use a fixed approval workflow for software installation, not an unrestricted autonomous agent.

## Check Your Understanding

<details>
<summary>What is the key idea behind when should you use an agent?</summary>

**Answer:** Agents are appropriate when a task requires choosing among multiple authorized actions based on changing observations; a deterministic workflow is usually preferable for simple predictable processes.

</details>

## Practice

1. Identify the user goal, available tools and authorization boundary.
2. Explain the main technical mechanism in your own words.
3. Describe one failure case and the safe response.

## Summary

- Agents are appropriate when a task requires choosing among multiple authorized actions based on changing observations; a deterministic workflow is usually preferable for simple predictable processes.
- Use a fixed approval workflow for software installation, not an unrestricted autonomous agent.
