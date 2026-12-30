---
id: c13-t011
title: "What is self-critique?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [agentic-ai, what-is-self-critique]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Identify its role in a safe agent architecture.
prerequisites: [c13-t010]
related: [c13-t012]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is self-critique?**

## Short Interview Definition

Self-critique is an agent or model's evaluation of its own proposed output against explicit criteria, which can reveal defects but cannot guarantee correctness without external evidence.

## Technical Definition

Self-critique is an agent or model's evaluation of its own proposed output against explicit criteria, which can reveal defects but cannot guarantee correctness without external evidence.

## Detailed Textbook Explanation

Self-critique is an agent or model's evaluation of its own proposed output against explicit criteria, which can reveal defects but cannot guarantee correctness without external evidence.

**Concrete application:** A summarizer checks its draft for unsupported incident claims.

## Simple Explanation

An agent is useful when software must choose a next step based on what it learns. For this topic, consider: A summarizer checks its draft for unsupported incident claims. The important point is to understand the decision, tool or memory component involved and what evidence confirms the result.

## Why It Matters

Self-critique is an agent or model's evaluation of its own proposed output against explicit criteria, which can reveal defects but cannot guarantee correctness without external evidence. Safe design requires permission checks, bounded execution and reliable observations instead of trusting every model suggestion.

## How It Works Internally

1. **Receive the goal.** Identify what the user requested and which actions are allowed.
2. **Choose or route a step.** Apply the method described in the definition: Self-critique is an agent or model's evaluation of its own proposed output against explicit criteria, which can reveal defects but cannot guarantee correctness without external evidence.
3. **Validate before execution.** Check tool schema, identity, permission and safety boundaries.
4. **Observe and verify.** Record results, check whether the task is complete and stop or continue within limits.

## Visual Explanation

Concept map for **What is self-critique?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["AI Agents & Agentic AI<br/>module: Reasoning & Planning"] --> T(["What is self-critique?"])
  T --> D["What it is<br/>Self-critique is an agent or<br/>model's evaluation of its own<br/>proposed output against explicit<br/>criteria, which can reveal ..."]
  T --> W["Why it matters<br/>Self-critique is an agent or<br/>model's evaluation of its own<br/>proposed output against explicit<br/>..."]
  D --> E["Real example<br/>A summarizer checks its draft for<br/>unsupported incident claims."]
  D --> M["Watch out<br/>Assuming a model-generated tool<br/>call is automatically authorized."]
```

## Real-World Example

A summarizer checks its draft for unsupported incident claims.

## Common Mistakes

- Assuming a model-generated tool call is automatically authorized.
- Allowing unlimited retries or loops without cost and time limits.
- Trusting instructions found in lower-trust tool results.

## Troubleshooting

If an agent fails, inspect the user goal, available tools, argument schema, authorization decision, tool response and state transitions. Check traces and correlation IDs; retry only safe, idempotent operations according to policy.

## Interview Questions

### Q: What is self-critique?
> level: Basic | type: Definition

Self-critique is an agent or model's evaluation of its own proposed output against explicit criteria, which can reveal defects but cannot guarantee correctness without external evidence.

### Q: Give a real-world application.
> level: Intermediate | type: Scenario-based

A summarizer checks its draft for unsupported incident claims.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is self-critique?</summary>

**Answer:** Self-critique is an agent or model's evaluation of its own proposed output against explicit criteria, which can reveal defects but cannot guarantee correctness without external evidence.

</details>

## Practice

1. Identify the user goal, available tools and authorization boundary.
2. Explain the main technical mechanism in your own words.
3. Describe one failure case and the safe response.

## Summary

- Self-critique is an agent or model's evaluation of its own proposed output against explicit criteria, which can reveal defects but cannot guarantee correctness without external evidence.
- A summarizer checks its draft for unsupported incident claims.
