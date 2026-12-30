---
id: c24-t041
title: "What is If Condition?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-if-condition]
objectives:
  - "'What is If Condition?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t040]
related: [c24-t042, c24-t047]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is If Condition?**

## Short Interview Definition

If Condition evaluates a Boolean expression and runs either the True activities or the False activities.

## Technical Definition

`expression` must return Boolean. It contains `ifTrueActivities` and `ifFalseActivities`. Nesting of container activities is limited, so put complex logic in a child pipeline via Execute Pipeline.

## Detailed Explanation

Use for simple yes/no decisions: file exists, rows > 0, environment is prod.

## Simple Explanation

A road junction with two directions.

## Why It Matters

Basic branching question.

## How It Works Internally

1. Write Boolean expression.
2. Add true branch.
3. Add false branch.
4. Continue after.

## Visual Explanation

```mermaid
flowchart LR
  I{"rowsCopied > 0?"} -->|"True"| N["Run notebook"]
  I -->|"False"| S["Log 'no data'"]
```

## Real-World Example

Skip the Databricks job when no new rows arrived, saving cluster cost.

## Platform Syntax Reference

```json
"expression": { "value": "@greater(activity('CopyOrders').output.rowsCopied, 0)", "type": "Expression" }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Expression returns a string 'true' not Boolean.
- Deep nested Ifs (use Switch).

## Troubleshooting

'Expression must evaluate to Boolean' → wrap with bool() or use equals().

## Interview Questions

### Q: What is If Condition?
> level: Basic | type: Definition

Branching activity with true/false activity sets.

### Q: If vs Switch?
> level: Basic | type: Comparison

If for two paths; Switch for many cases by value.

### Q: Skip a notebook when no rows copied?
> level: Intermediate | type: Scenario-based

If greater(rowsCopied,0).

## Check Your Understanding

<details>
<summary>What type must the expression return?</summary>

**Answer:** Boolean.

</details>

## Practice

1. Branch on Get Metadata exists.

## Summary

- Two branches.
- Boolean expression.
- Use Switch for many.
