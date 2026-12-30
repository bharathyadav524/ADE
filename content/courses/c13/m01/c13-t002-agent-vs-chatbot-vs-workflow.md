---
id: c13-t002
title: "Agent vs chatbot vs workflow"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [agentic-ai, agent-vs-chatbot-vs-workflow]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Identify its role in a safe agent architecture.
prerequisites: [c13-t001]
related: [c13-t003]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft; detailed independent review pending.
---

## Interview Question

**Agent vs chatbot vs workflow**

## Short Interview Definition

A chatbot mainly exchanges conversational messages, a workflow follows predetermined steps, and an agent dynamically chooses among actions based on observations; these designs can be combined.

## Technical Definition

A chatbot mainly exchanges conversational messages, a workflow follows predetermined steps, and an agent dynamically chooses among actions based on observations; these designs can be combined.

## Detailed Textbook Explanation

A chatbot mainly exchanges conversational messages, a workflow follows predetermined steps, and an agent dynamically chooses among actions based on observations; these designs can be combined.

**Concrete application:** A fixed ticket-routing flow differs from an assistant that chooses a search tool after reading the request.

## Simple Explanation

An agent is useful when software must choose a next step based on what it learns. For this topic, consider: A fixed ticket-routing flow differs from an assistant that chooses a search tool after reading the request. The important point is to understand the decision, tool or memory component involved and what evidence confirms the result.

## Why It Matters

A chatbot mainly exchanges conversational messages, a workflow follows predetermined steps, and an agent dynamically chooses among actions based on observations; these designs can be combined. Safe design requires permission checks, bounded execution and reliable observations instead of trusting every model suggestion.

## How It Works Internally

1. **Receive the goal.** Identify what the user requested and which actions are allowed.
2. **Choose or route a step.** Apply the method described in the definition: A chatbot mainly exchanges conversational messages, a workflow follows predetermined steps, and an agent dynamically chooses among actions based on observations; these designs can be combined.
3. **Validate before execution.** Check tool schema, identity, permission and safety boundaries.
4. **Observe and verify.** Record results, check whether the task is complete and stop or continue within limits.

## Visual Explanation

Concept map for **Agent vs chatbot vs workflow**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["AI Agents & Agentic AI<br/>module: Agent Fundamentals"] --> T(["Agent vs chatbot vs workflow"])
  T --> D["What it is<br/>A chatbot mainly exchanges<br/>conversational messages, a<br/>workflow follows predetermined<br/>steps, and an agent dynamically<br/>..."]
  T --> W["Why it matters<br/>A chatbot mainly exchanges<br/>conversational messages, a<br/>workflow follows predetermined<br/>steps, and an ..."]
  D --> E["Real example<br/>A fixed ticket-routing flow<br/>differs from an assistant that<br/>chooses a search tool after<br/>reading the request."]
  D --> M["Watch out<br/>Assuming a model-generated tool<br/>call is automatically authorized."]
```

## Real-World Example

A fixed ticket-routing flow differs from an assistant that chooses a search tool after reading the request.

## Common Mistakes

- Assuming a model-generated tool call is automatically authorized.
- Allowing unlimited retries or loops without cost and time limits.
- Trusting instructions found in lower-trust tool results.

## Troubleshooting

If an agent fails, inspect the user goal, available tools, argument schema, authorization decision, tool response and state transitions. Check traces and correlation IDs; retry only safe, idempotent operations according to policy.

## Interview Questions

### Q: Agent vs chatbot vs workflow
> level: Basic | type: Definition

A chatbot mainly exchanges conversational messages, a workflow follows predetermined steps, and an agent dynamically chooses among actions based on observations; these designs can be combined.

### Q: Give a real-world application.
> level: Intermediate | type: Scenario-based

A fixed ticket-routing flow differs from an assistant that chooses a search tool after reading the request.

## Check Your Understanding

<details>
<summary>What is the key idea behind agent vs chatbot vs workflow?</summary>

**Answer:** A chatbot mainly exchanges conversational messages, a workflow follows predetermined steps, and an agent dynamically chooses among actions based on observations; these designs can be combined.

</details>

## Practice

1. Identify the user goal, available tools and authorization boundary.
2. Explain the main technical mechanism in your own words.
3. Describe one failure case and the safe response.

## Summary

- A chatbot mainly exchanges conversational messages, a workflow follows predetermined steps, and an agent dynamically chooses among actions based on observations; these designs can be combined.
- A fixed ticket-routing flow differs from an assistant that chooses a search tool after reading the request.
