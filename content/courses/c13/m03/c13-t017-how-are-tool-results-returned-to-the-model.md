---
id: c13-t017
title: "How are tool results returned to the model?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [agentic-ai, how-are-tool-results-returned-to-the-model]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Identify its role in a safe agent architecture.
prerequisites: [c13-t016]
related: [c13-t018]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft; detailed independent review pending.
---

## Interview Question

**How are tool results returned to the model?**

## Short Interview Definition

Tool results are returned to an agent as structured observations associated with the tool call, allowing the model or controller to continue with verified information.

## Technical Definition

Tool results are returned to an agent as structured observations associated with the tool call, allowing the model or controller to continue with verified information.

## Detailed Textbook Explanation

Tool results are returned to an agent as structured observations associated with the tool call, allowing the model or controller to continue with verified information.

**Concrete application:** A lookup returns {"status":"Open"}, which the assistant uses in its answer.

## Simple Explanation

An agent is useful when software must choose a next step based on what it learns. For this topic, consider: A lookup returns {"status":"Open"}, which the assistant uses in its answer. The important point is to understand the decision, tool or memory component involved and what evidence confirms the result.

## Why It Matters

Tool results are returned to an agent as structured observations associated with the tool call, allowing the model or controller to continue with verified information. Safe design requires permission checks, bounded execution and reliable observations instead of trusting every model suggestion.

## How It Works Internally

1. **Receive the goal.** Identify what the user requested and which actions are allowed.
2. **Choose or route a step.** Apply the method described in the definition: Tool results are returned to an agent as structured observations associated with the tool call, allowing the model or controller to continue with verified information.
3. **Validate before execution.** Check tool schema, identity, permission and safety boundaries.
4. **Observe and verify.** Record results, check whether the task is complete and stop or continue within limits.

## Visual Explanation

Concept map for **How are tool results returned to the model?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["AI Agents & Agentic AI<br/>module: Tools & Function Calling"] --> T(["How are tool results<br/>returned to the model?"])
  T --> D["What it is<br/>Tool results are returned to an<br/>agent as structured observations<br/>associated with the tool call,<br/>allowing the model or ..."]
  T --> W["Why it matters<br/>Tool results are returned to an<br/>agent as structured observations<br/>associated with the tool call ..."]
  D --> E["Real example<br/>A lookup returns 'status':'Open',<br/>which the assistant uses in its<br/>answer."]
  D --> M["Watch out<br/>Assuming a model-generated tool<br/>call is automatically authorized."]
```

## Real-World Example

A lookup returns {"status":"Open"}, which the assistant uses in its answer.

## Practical Implementation

This is a small **local demonstration** using Python's standard library. It does not invoke an actual model or cloud tool.

```python
result={"status":"Open","ticket_id":"INC-42"}
print(result["status"])
```

## Expected Output

```text
Open
```

The output was verified by executing the code.

## Agent Integration Syntax

```text
1. Define a tool name, purpose, argument schema and permission scope.
2. Present only allowed tool definitions to the model.
3. Validate the proposed tool call against schema and authorization.
4. Execute the approved operation in application code.
5. Return structured observations and record an audit event.
```

This is **framework-independent pseudocode**, not an executed cloud API call.

## Common Mistakes

- Assuming a model-generated tool call is automatically authorized.
- Allowing unlimited retries or loops without cost and time limits.
- Trusting instructions found in lower-trust tool results.

## Troubleshooting

If an agent fails, inspect the user goal, available tools, argument schema, authorization decision, tool response and state transitions. Check traces and correlation IDs; retry only safe, idempotent operations according to policy.

## Interview Questions

### Q: How are tool results returned to the model?
> level: Basic | type: Definition

Tool results are returned to an agent as structured observations associated with the tool call, allowing the model or controller to continue with verified information.

### Q: Give a real-world application.
> level: Intermediate | type: Scenario-based

A lookup returns {"status":"Open"}, which the assistant uses in its answer.

## Check Your Understanding

<details>
<summary>What is the key idea behind how are tool results returned to the model?</summary>

**Answer:** Tool results are returned to an agent as structured observations associated with the tool call, allowing the model or controller to continue with verified information.

</details>

## Practice

1. Identify the user goal, available tools and authorization boundary.
2. Explain the main technical mechanism in your own words.
3. Describe one failure case and the safe response.

## Summary

- Tool results are returned to an agent as structured observations associated with the tool call, allowing the model or controller to continue with verified information.
- A lookup returns {"status":"Open"}, which the assistant uses in its answer.
