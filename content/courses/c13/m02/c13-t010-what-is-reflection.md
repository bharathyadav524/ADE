---
id: c13-t010
title: "What is reflection?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [agentic-ai, what-is-reflection]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Identify its role in a safe agent architecture.
prerequisites: [c13-t009]
related: [c13-t011]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is reflection?**

## Short Interview Definition

Reflection is a deliberate review of intermediate or completed agent outputs against objectives or feedback to identify errors and improve subsequent actions.

## Technical Definition

Reflection is a deliberate review of intermediate or completed agent outputs against objectives or feedback to identify errors and improve subsequent actions.

## Detailed Textbook Explanation

Reflection is a deliberate review of intermediate or completed agent outputs against objectives or feedback to identify errors and improve subsequent actions.

**Concrete application:** A research agent checks whether its answer actually cites the requested source.

## Simple Explanation

An agent is useful when software must choose a next step based on what it learns. For this topic, consider: A research agent checks whether its answer actually cites the requested source. The important point is to understand the decision, tool or memory component involved and what evidence confirms the result.

## Why It Matters

Reflection is a deliberate review of intermediate or completed agent outputs against objectives or feedback to identify errors and improve subsequent actions. Safe design requires permission checks, bounded execution and reliable observations instead of trusting every model suggestion.

## How It Works Internally

1. **Receive the goal.** Identify what the user requested and which actions are allowed.
2. **Choose or route a step.** Apply the method described in the definition: Reflection is a deliberate review of intermediate or completed agent outputs against objectives or feedback to identify errors and improve subsequent actions.
3. **Validate before execution.** Check tool schema, identity, permission and safety boundaries.
4. **Observe and verify.** Record results, check whether the task is complete and stop or continue within limits.

## Visual Explanation

Concept map for **What is reflection?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["AI Agents & Agentic AI<br/>module: Reasoning & Planning"] --> T(["What is reflection?"])
  T --> D["What it is<br/>Reflection is a deliberate review<br/>of intermediate or completed agent<br/>outputs against objectives or<br/>feedback to identify ..."]
  T --> W["Why it matters<br/>Reflection is a deliberate review<br/>of intermediate or completed agent<br/>outputs against objectives or ..."]
  D --> E["Real example<br/>A research agent checks whether<br/>its answer actually cites the<br/>requested source."]
  D --> M["Watch out<br/>Assuming a model-generated tool<br/>call is automatically authorized."]
```

## Real-World Example

A research agent checks whether its answer actually cites the requested source.

## Common Mistakes

- Assuming a model-generated tool call is automatically authorized.
- Allowing unlimited retries or loops without cost and time limits.
- Trusting instructions found in lower-trust tool results.

## Troubleshooting

If an agent fails, inspect the user goal, available tools, argument schema, authorization decision, tool response and state transitions. Check traces and correlation IDs; retry only safe, idempotent operations according to policy.

## Interview Questions

### Q: What is reflection?
> level: Basic | type: Definition

Reflection is a deliberate review of intermediate or completed agent outputs against objectives or feedback to identify errors and improve subsequent actions.

### Q: Give a real-world application.
> level: Intermediate | type: Scenario-based

A research agent checks whether its answer actually cites the requested source.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is reflection?</summary>

**Answer:** Reflection is a deliberate review of intermediate or completed agent outputs against objectives or feedback to identify errors and improve subsequent actions.

</details>

## Practice

1. Identify the user goal, available tools and authorization boundary.
2. Explain the main technical mechanism in your own words.
3. Describe one failure case and the safe response.

## Summary

- Reflection is a deliberate review of intermediate or completed agent outputs against objectives or feedback to identify errors and improve subsequent actions.
- A research agent checks whether its answer actually cites the requested source.
