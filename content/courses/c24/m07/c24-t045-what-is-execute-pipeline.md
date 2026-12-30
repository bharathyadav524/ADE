---
id: c24-t045
title: "What is Execute Pipeline?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-execute-pipeline]
objectives:
  - "'What is Execute Pipeline?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t044]
related: [c24-t006, c24-t040]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is Execute Pipeline?**

## Short Interview Definition

Execute Pipeline calls another (child) pipeline from a parent, optionally waiting for it to finish.

## Technical Definition

Settings: `pipeline` reference, `parameters`, `waitOnCompletion` (true = wait and inherit success/failure). Children can return values via pipeline return value (Set Variable with `pipelineReturnValue`), read as `@activity('X').output.pipelineReturnValue.key`. Used for modular design and to nest loops.

## Detailed Explanation

Parent-child pattern: parent orchestrates, children are reusable units (copy one table, run one notebook).

## Simple Explanation

A manager assigns a task to a team and waits for the report.

## Why It Matters

Modular design and nested loops are common interview topics.

## How It Works Internally

1. Create child with parameters.
2. Parent adds Execute Pipeline.
3. Map parameters.
4. Set waitOnCompletion.
5. Read return value.

## Visual Explanation

Concept map for **What is Execute Pipeline?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Control Flow"] --> T(["What is Execute Pipeline?"])
  T --> D["What it is<br/>Settings: pipeline reference,<br/>parameters, waitOnCompletion (true<br/>= wait and inherit<br/>success/failure)."]
  T --> W["Why it matters<br/>Modular design and nested loops<br/>are common interview topics."]
  D --> E["Real example<br/>A parent loops over 5 source<br/>systems, each calls a child that<br/>loops over its tables."]
  D --> M["Watch out<br/>waitOnCompletion false but next<br/>steps assume child finished."]
```

## Real-World Example

A parent loops over 5 source systems; each calls a child that loops over its tables.

## Platform Syntax Reference

```json
{ "name": "RunChild", "type": "ExecutePipeline",
  "typeProperties": { "pipeline": { "referenceName": "pl_child_copy", "type": "PipelineReference" },
    "waitOnCompletion": true,
    "parameters": { "table": "@item().table_name" } } }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- waitOnCompletion false but next steps assume child finished.
- Too many levels of nesting.

## Troubleshooting

Parent shows failure → click the child run link in Monitor to see the real failing activity.

## Interview Questions

### Q: What is Execute Pipeline?
> level: Basic | type: Definition

Calls a child pipeline with parameters.

### Q: What does waitOnCompletion do?
> level: Intermediate | type: Definition

Parent waits for child and takes its status.

### Q: How to return a value from child?
> level: Advanced | type: Scenario-based

Set pipeline return value in child; read output.pipelineReturnValue in parent.

## Check Your Understanding

<details>
<summary>How do you nest ForEach loops?</summary>

**Answer:** Outer ForEach → Execute Pipeline → inner ForEach.

</details>

## Practice

1. Build parent/child with a return value.

## Summary

- Modular parent-child.
- waitOnCompletion.
- Return values.
