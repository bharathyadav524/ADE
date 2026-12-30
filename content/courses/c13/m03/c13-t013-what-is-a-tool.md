---
id: c13-t013
title: "What is a tool?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [agentic-ai, what-is-a-tool]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Identify its role in a safe agent architecture.
prerequisites: [c13-t012]
related: [c13-t014]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is a tool?**

## Short Interview Definition

An agent tool is a callable capability exposed through an application interface, such as search, calculation, database query or ticket lookup, with a defined contract and permissions.

## Technical Definition

An agent tool is a callable capability exposed through an application interface, such as search, calculation, database query or ticket lookup, with a defined contract and permissions.

## Detailed Textbook Explanation

An agent tool is a callable capability exposed through an application interface, such as search, calculation, database query or ticket lookup, with a defined contract and permissions.

**Concrete application:** get_ticket_status accepts a ticket ID and returns a structured status.

## Simple Explanation

An agent is useful when software must choose a next step based on what it learns. For this topic, consider: get_ticket_status accepts a ticket ID and returns a structured status. The important point is to understand the decision, tool or memory component involved and what evidence confirms the result.

## Why It Matters

An agent tool is a callable capability exposed through an application interface, such as search, calculation, database query or ticket lookup, with a defined contract and permissions. Safe design requires permission checks, bounded execution and reliable observations instead of trusting every model suggestion.

## How It Works Internally

1. **Receive the goal.** Identify what the user requested and which actions are allowed.
2. **Choose or route a step.** Apply the method described in the definition: An agent tool is a callable capability exposed through an application interface, such as search, calculation, database query or ticket lookup, with a defined contract and permissions.
3. **Validate before execution.** Check tool schema, identity, permission and safety boundaries.
4. **Observe and verify.** Record results, check whether the task is complete and stop or continue within limits.

## Visual Explanation

This diagram shows how **What is a tool?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
sequenceDiagram
  participant U as User
  participant L as LLM
  participant A as App
  participant T as Tool API
  U->>L: "Status of ticket 4512?"
  L-->>A: call get_ticket(id=4512)
  A->>A: validate args + permissions
  A->>T: GET /tickets/4512
  T-->>A: {status: "In progress"}
  A->>L: tool result
  L-->>U: "Ticket 4512 is in progress."
```

## Real-World Example

get_ticket_status accepts a ticket ID and returns a structured status.

## Common Mistakes

- Assuming a model-generated tool call is automatically authorized.
- Allowing unlimited retries or loops without cost and time limits.
- Trusting instructions found in lower-trust tool results.

## Troubleshooting

If an agent fails, inspect the user goal, available tools, argument schema, authorization decision, tool response and state transitions. Check traces and correlation IDs; retry only safe, idempotent operations according to policy.

## Interview Questions

### Q: What is a tool?
> level: Basic | type: Definition

An agent tool is a callable capability exposed through an application interface, such as search, calculation, database query or ticket lookup, with a defined contract and permissions.

### Q: Give a real-world application.
> level: Intermediate | type: Scenario-based

get_ticket_status accepts a ticket ID and returns a structured status.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is a tool?</summary>

**Answer:** An agent tool is a callable capability exposed through an application interface, such as search, calculation, database query or ticket lookup, with a defined contract and permissions.

</details>

## Practice

1. Identify the user goal, available tools and authorization boundary.
2. Explain the main technical mechanism in your own words.
3. Describe one failure case and the safe response.

## Summary

- An agent tool is a callable capability exposed through an application interface, such as search, calculation, database query or ticket lookup, with a defined contract and permissions.
- get_ticket_status accepts a ticket ID and returns a structured status.
