---
id: c12-t107
title: "How do you build a grounded prompt?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [rag, how-do-you-build-a-grounded-prompt]
objectives:
  - Explain the concept and its place in a RAG system.
  - Identify an implementation example and evaluation check.
prerequisites: [c12-t106]
related: [c12-t108]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; not approved for publication.
---

## Interview Question

**How do you build a grounded prompt?**

## Technical Definition

A grounded prompt clearly separates the user question, authorized retrieved passages and instructions to answer only from evidence or abstain when evidence is insufficient.

## Detailed Explanation

A grounded prompt clearly separates the user question, authorized retrieved passages and instructions to answer only from evidence or abstain when evidence is insufficient.

**RAG engineering context:** Rerank candidates and assemble nonduplicated authorized context.

## Simple Explanation

Answer using the provided runbook excerpts and cite the source document for each step.

## Why It Matters

Rerank candidates and assemble nonduplicated authorized context. RAG is useful only when the system retrieves the right evidence and respects access controls.

## How It Works Internally

1. **Input:** Identify the user question or document source involved in the example.
2. **Processing:** A grounded prompt clearly separates the user question, authorized retrieved passages and instructions to answer only from evidence or abstain when evidence is insufficient.
3. **Result:** Answer using the provided runbook excerpts and cite the source document for each step.
4. **Validation:** Check source relevance, permissions, citation support and operational errors.

## Visual Explanation

This diagram shows how **How do you build a grounded prompt?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  CH["retrieved chunks with IDs"] --> LLM["LLM: answer only from chunks"]
  LLM --> A["answer sentence + [doc 3, p.4]"]
  A --> CHK{"claim supported by cited chunk?"}
  CHK -->|"yes"| OK["return"]
  CHK -->|"no"| NA["'I could not find this in the documents'"]
```

## Real-World Example

Answer using the provided runbook excerpts and cite the source document for each step.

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

### Q: How do you build a grounded prompt?
> level: Basic | type: Definition

A grounded prompt clearly separates the user question, authorized retrieved passages and instructions to answer only from evidence or abstain when evidence is insufficient.

### Q: Give an example of this concept.
> level: Intermediate | type: Scenario-based

Answer using the provided runbook excerpts and cite the source document for each step.

## Check Your Understanding

<details>
<summary>What is the main idea behind how do you build a grounded prompt?</summary>

**Answer:** A grounded prompt clearly separates the user question, authorized retrieved passages and instructions to answer only from evidence or abstain when evidence is insufficient.

</details>

## Practice

1. Describe the source data, index and query involved in this topic.
2. Identify how you would check whether retrieved evidence supports an answer.
3. Explain one security or data-freshness failure case.

## Summary

- A grounded prompt clearly separates the user question, authorized retrieved passages and instructions to answer only from evidence or abstain when evidence is insufficient.
- Rerank candidates and assemble nonduplicated authorized context.
