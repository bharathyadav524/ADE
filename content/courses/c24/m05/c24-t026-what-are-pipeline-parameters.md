---
id: c24-t026
title: "What are pipeline parameters?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-are-pipeline-parameters]
objectives:
  - "'What are pipeline parameters?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t025]
related: [c24-t027, c24-t030, c24-t056]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What are pipeline parameters?**

## Short Interview Definition

Pipeline parameters are read-only input values passed to a pipeline when a run starts, such as a table name or load date.

## Technical Definition

Defined under `properties.parameters` with a type (String, Int, Float, Bool, Array, Object, SecureString) and optional default. Read with `@pipeline().parameters.name`. Values come from triggers, Execute Pipeline, Debug or the REST API. They cannot change during the run.

## Detailed Explanation

Use parameters for anything that changes between runs or environments: table, folder, date, source system. They make one pipeline reusable for many cases.

**Practical situation:** `pl_copy_table` with parameters `schema`, `table`, `load_date` is called 200 times by a ForEach parent.

## Simple Explanation

Like filling a form before starting a machine: once the machine starts, the form cannot be edited.

## Why It Matters

Reusable pipelines depend on parameters; interviewers often compare them with variables.

## How It Works Internally

1. Define parameters on the pipeline.
2. Caller supplies values (trigger, parent, debug).
3. ADF fixes values for the run.
4. Activities read them with expressions.

## Visual Explanation

Concept map for **What are pipeline parameters?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Parameters & Variables"] --> T(["What are pipeline<br/>parameters?"])
  T --> D["What it is<br/>Defined under<br/>properties.parameters with a type<br/>(String, Int, Float, Bool, Array,<br/>Object, SecureString) and optional<br/>..."]
  T --> W["Why it matters<br/>Reusable pipelines depend on<br/>parameters, interviewers often<br/>compare them with variables."]
  D --> E["Real example<br/>A parent passes @item().table_name<br/>to a child's table parameter for<br/>each control-table row."]
  D --> M["Watch out<br/>Trying to change a parameter<br/>during a run (use a variable)."]
```

## Real-World Example

A parent passes `@item().table_name` to a child's `table` parameter for each control-table row.

## Platform Syntax Reference

```json
"parameters": { "table": { "type": "string" },
                "load_date": { "type": "string", "defaultValue": "" } }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Trying to change a parameter during a run (use a variable).
- Putting secrets in String parameters (use Key Vault or SecureString).

## Troubleshooting

Wrong value used? Check the pipeline run's Parameters panel in Monitor to see what was actually passed.

## Interview Questions

### Q: What is a pipeline parameter?
> level: Basic | type: Definition

A read-only input value supplied when the pipeline run starts.

### Q: Parameter vs variable?
> level: Basic | type: Comparison

Parameters are fixed inputs for a run; variables can be changed during the run with Set/Append Variable.

### Q: How does a parent pass values to a child pipeline?
> level: Intermediate | type: Scenario-based

Execute Pipeline activity maps expressions such as @item().table to the child's parameters.

## Check Your Understanding

<details>
<summary>Can a Set Variable activity change a parameter?</summary>

**Answer:** No. Parameters are read-only during a run.

</details>

## Practice

1. Create a pipeline with table and load_date parameters and run it twice with different values.

## Summary

- Inputs fixed at run start.
- Read via @pipeline().parameters.x.
- Make pipelines reusable.
