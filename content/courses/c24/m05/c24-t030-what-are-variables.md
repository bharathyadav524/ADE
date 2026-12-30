---
id: c24-t030
title: "What are variables?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-are-variables]
objectives:
  - "'What are variables?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t029]
related: [c24-t026, c24-t031]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What are variables?**

## Short Interview Definition

Variables are values inside a pipeline run that can change during the run, used for counters, flags and lists.

## Technical Definition

Defined under `properties.variables` with type String, Boolean, Array (and newer Integer support in some versions). Read with `@variables('name')`. Changed with Set Variable or Append Variable. Variables are pipeline-scoped, so in a parallel ForEach multiple iterations share and can overwrite them.

## Detailed Explanation

Rule: parameters for inputs, variables for working state. Inside parallel ForEach avoid Set Variable or make the loop sequential.

## Simple Explanation

A whiteboard you can erase and rewrite during the day.

## Why It Matters

Classic parameter-vs-variable question and a common race-condition bug.

## How It Works Internally

1. Declare variable with type/default.
2. Set Variable updates value.
3. Append Variable adds to arrays.
4. Read with @variables().

## Visual Explanation

Concept map for **What are variables?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Parameters & Variables"] --> T(["What are variables?"])
  T --> D["What it is<br/>Defined under properties.variables<br/>with type String, Boolean, Array<br/>(and newer Integer support in some<br/>versions)."]
  T --> W["Why it matters<br/>Classic parameter-vs-variable<br/>question and a common<br/>race-condition bug."]
  D --> E["Real example<br/>A has_files Boolean set from Get<br/>Metadata decides if the load<br/>continues."]
  D --> M["Watch out<br/>Using Set Variable inside a<br/>parallel ForEach."]
```

## Real-World Example

A `has_files` Boolean set from Get Metadata decides if the load continues.

## Common Mistakes

- Using Set Variable inside a parallel ForEach.
- Trying to read a variable from a child pipeline (scope is per pipeline).

## Troubleshooting

Unexpected variable value in a loop → make ForEach sequential or move logic into a child pipeline.

## Interview Questions

### Q: What is a variable in ADF?
> level: Basic | type: Definition

A pipeline-scoped value that can change during the run.

### Q: Why is Set Variable risky in ForEach?
> level: Advanced | type: Troubleshooting

Parallel iterations share the pipeline-scoped variable and overwrite each other.

### Q: Which variable types exist?
> level: Basic | type: Definition

String, Boolean, Array (Integer in newer versions).

## Check Your Understanding

<details>
<summary>Scope of a variable?</summary>

**Answer:** The pipeline run.

</details>

## Practice

1. Set a Boolean variable from Get Metadata exists output.

## Summary

- Changeable during run.
- Pipeline scope.
- Beware parallel loops.
