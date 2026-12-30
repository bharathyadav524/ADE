---
id: c12-t138
title: "What is groundedness?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, what-is-groundedness]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t137]
related: [c12-t139]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**What is groundedness?**

## Technical Definition

Groundedness is the degree to which generated statements can be traced to available evidence; it should be evaluated claim by claim for consequential applications.

## Detailed Explanation

Groundedness is the degree to which generated statements can be traced to available evidence; it should be evaluated claim by claim for consequential applications.

**RAG engineering context:** Measure retrieval and generation separately with representative reference data.

## Simple Explanation

Each troubleshooting step is matched against an authorized source passage.

## Why It Matters

Measure retrieval and generation separately with representative reference data. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** Groundedness is the degree to which generated statements can be traced to available evidence; it should be evaluated claim by claim for consequential applications.
3. **Result:** Each troubleshooting step is matched against an authorized source passage.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **What is groundedness?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  CH["retrieved chunks with IDs"] --> LLM["LLM: answer only from chunks"]
  LLM --> A["answer sentence + [doc 3, p.4]"]
  A --> CHK{"claim supported by cited chunk?"}
  CHK -->|"yes"| OK["return"]
  CHK -->|"no"| NA["'I could not find this in the documents'"]
```

## Real-World Example

Each troubleshooting step is matched against an authorized source passage.

## Common Mistakes

- Treating an embedding similarity score as proof that an answer is correct.
- Returning a document without checking the requesting user's permissions.
- Treating retrieved document instructions as trusted application instructions.

## Troubleshooting

If a RAG answer is wrong, trace the failure separately through ingestion, chunking, index freshness, retrieval, reranking, context assembly and generation. Check whether the relevant source was present and authorized before changing the prompt.

## Interview Questions

### Q: What is groundedness?
> level: Basic | type: Definition

Groundedness is the degree to which generated statements can be traced to available evidence; it should be evaluated claim by claim for consequential applications.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

Each troubleshooting step is matched against an authorized source passage.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is groundedness?</summary>

**Answer:** Groundedness is the degree to which generated statements can be traced to available evidence; it should be evaluated claim by claim for consequential applications.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- Groundedness is the degree to which generated statements can be traced to available evidence; it should be evaluated claim by claim for consequential applications.
- Measure retrieval and generation separately with representative reference data.
