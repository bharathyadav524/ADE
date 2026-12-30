---
id: c24-t089
title: "Environment parameters"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, environment-parameters]
objectives:
  - "'Environment parameters' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t088]
related: [c24-t029, c24-t087]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Environment parameters**

## Short Interview Definition

Environment parameters replace dev values (URLs, server names, Key Vault, storage) with test/prod values at deployment.

## Technical Definition

Use ARM template parameter files per environment, global parameter overrides, Key Vault per environment (secret names same, vault URL different), and custom parameter definitions for properties not parameterized by default.

## Detailed Explanation

Same code everywhere, only configuration differs.

## Simple Explanation

Same recipe, different kitchen address.

## Why It Matters

CI/CD question.

## How It Works Internally

1. Identify env-specific values.
2. Parameterize them.
3. Create param files.
4. Deploy with right file.

## Visual Explanation

Concept map for **Environment parameters**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Git & CI/CD"] --> T(["Environment parameters"])
  T --> D["What it is<br/>Use ARM template parameter files<br/>per environment, global parameter<br/>overrides, Key Vault per<br/>environment (secret names ..."]
  T --> W["Why it matters<br/>CI/CD question."]
  D --> E["Real example<br/>Prod accidentally pointing to dev<br/>storage was prevented by parameter<br/>validation checks."]
  D --> M["Watch out<br/>Hard-coded URLs not parameterized."]
```

## Comparison Table

| Value | Dev | Prod |
| --- | --- | --- |
| Key Vault | kv-data-dev | kv-data-prod |
| ADLS URL | stdatadev | stdataprod |
| env global param | dev | prod |

## Real-World Example

Prod accidentally pointing to dev storage was prevented by parameter validation checks.

## Common Mistakes

- Hard-coded URLs not parameterized.
- Different secret names per env.

## Troubleshooting

Prod reading dev data → inspect deployed linked service properties.

## Interview Questions

### Q: How handle env differences?
> level: Intermediate | type: Definition

ARM parameter files, global param overrides, per-env Key Vault.

### Q: Property not in ARM params?
> level: Advanced | type: Scenario-based

Add to arm-template-parameters-definition.json.

### Q: Prod points to dev?
> level: Intermediate | type: Troubleshooting

Missing override in parameter file.

## Check Your Understanding

<details>
<summary>What stays the same across envs?</summary>

**Answer:** Pipeline code and secret names.

</details>

## Practice

1. List env-specific values for your factory.

## Summary

- Parameter files.
- Per-env Key Vault.
- Same code.
