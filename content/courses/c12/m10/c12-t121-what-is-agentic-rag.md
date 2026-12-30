---
id: c12-t121
title: "What is Agentic RAG?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-agentic-rag]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t120]
related: [c12-t122]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is Agentic RAG?**

## Technical Definition

Agentic RAG uses a tool-using control loop that decides what to retrieve, inspects evidence and may issue further authorized retrieval steps before generating an answer.

## Detailed Explanation

Agentic RAG uses a tool-using control loop that decides what to retrieve, inspects evidence and may issue further authorized retrieval steps before generating an answer.

**RAG engineering context:** Add advanced retrieval workflows only when simpler retrieval fails evaluation.

## Simple Explanation

An assistant searches policy, checks a ticket status API and combines evidence.

## Why It Matters

Add advanced retrieval workflows only when simpler retrieval fails evaluation. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Agentic RAG uses a tool-using control loop that decides what to retrieve, inspects evidence and may issue further authorized retrieval steps before generating an answer.
3. **Result:** An assistant searches policy, checks a ticket status API and combines evidence.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is Agentic RAG?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

An assistant searches policy, checks a ticket status API and combines evidence.

## Architecture / Pseudocode

```text
1. Authenticate the requesting user.
2. Search only documents the user can access.
3. Rank and validate source passages.
4. Assemble a prompt with source IDs and evidence.
5. Generate an answer, verify citations and log diagnostics.
```

This is **pseudocode**, not a deployed service or an executed API call.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is Agentic RAG?
> level: Basic | type: Definition

Agentic RAG uses a tool-using control loop that decides what to retrieve, inspects evidence and may issue further authorized retrieval steps before generating an answer.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

An assistant searches policy, checks a ticket status API and combines evidence.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is agentic rag?</summary>

**Answer:** Agentic RAG uses a tool-using control loop that decides what to retrieve, inspects evidence and may issue further authorized retrieval steps before generating an answer.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Agentic RAG uses a tool-using control loop that decides what to retrieve, inspects evidence and may issue further authorized retrieval steps before generating an answer.
- Add advanced retrieval workflows only when simpler retrieval fails evaluation.
