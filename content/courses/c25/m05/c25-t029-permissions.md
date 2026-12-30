---
id: c25-t029
title: "Permissions"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-databricks, permissions]
objectives:
  - "Explain Permissions in an interview."
  - "Describe the implementation and operational risks."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Initial topic-specific review draft.
---

## Interview Question

**Permissions**

## Short Interview Definition

Unity Catalog privileges define who may USE catalogs/schemas and SELECT, MODIFY or CREATE objects.

## Technical Definition

Users need appropriate parent USE privileges plus object privileges; grant to groups rather than individuals.

## Detailed Explanation

Unity Catalog privileges define who may USE catalogs/schemas and SELECT, MODIFY or CREATE objects. Users need appropriate parent USE privileges plus object privileges; grant to groups rather than individuals. In an enterprise implementation, define the owner, permissions, configuration and measurable success criteria before production rollout.

## Simple Explanation

Think of this as one part of a data platform workflow: permissions leads to configure / authorize, then execute / evaluate, and finally observe / verify. Each step has a separate responsibility.

## Why It Matters

Give analysts USE CATALOG, USE SCHEMA and SELECT on Gold. Understanding permissions helps you choose the right implementation and avoid avoidable production failures.

## How It Works Internally

1. Establish the required identity, input and configuration for permissions.
2. Users need appropriate parent USE privileges plus object privileges; grant to groups rather than individuals.
3. Run or query the configured resource and inspect outputs, metrics or permissions.
4. Handle retries, failures and audit evidence before promoting to production.

## Visual Explanation

Concept map for **Permissions**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Databricks<br/>module: Unity Catalog"] --> T(["Permissions"])
  T --> D["What it is<br/>Users need appropriate parent USE<br/>privileges plus object privileges,<br/>grant to groups rather than<br/>individuals."]
  T --> W["Why it matters<br/>Give analysts USE CATALOG, USE<br/>SCHEMA and SELECT on Gold."]
  D --> E["Real example<br/>Give analysts USE CATALOG, USE<br/>SCHEMA and SELECT on Gold."]
  D --> M["Watch out<br/>Granting SELECT without parent USE<br/>privileges."]
```

## Real-World Example

Give analysts USE CATALOG, USE SCHEMA and SELECT on Gold.

## Platform Syntax Reference

```sql
GRANT USE CATALOG ON CATALOG prod TO `analysts`;
GRANT USE SCHEMA ON SCHEMA prod.sales TO `analysts`;
GRANT SELECT ON TABLE prod.sales.daily_revenue TO `analysts`;
```

**Not executed:** Reference syntax for Azure Databricks. Adapt workspace names, privileges, runtime version and resource paths before use.

## Common Mistakes

- Granting SELECT without parent USE privileges.
- Skipping a representative test with production-like data and permissions.

## Troubleshooting

If permissions behaves unexpectedly, check the exact exception and affected run, verify identities and configuration, then compare the observed output with the expected result. Specifically watch for: granting select without parent use privileges.

## Interview Questions

### Q: Permissions?
> level: Basic | type: Definition

Unity Catalog privileges define who may USE catalogs/schemas and SELECT, MODIFY or CREATE objects.

### Q: What happens internally?
> level: Intermediate | type: Scenario-based

Users need appropriate parent USE privileges plus object privileges; grant to groups rather than individuals.

### Q: Describe a production use case and a risk.
> level: Advanced | type: Scenario-based

Use case: Give analysts USE CATALOG, USE SCHEMA and SELECT on Gold. Risk: Granting SELECT without parent USE privileges.

## Check Your Understanding

<details>
<summary>What is the key production risk for permissions?</summary>

**Answer:** Granting SELECT without parent USE privileges.

</details>

## Practice

1. Sketch the data or control flow for permissions.
2. Explain how you would test this scenario: Give analysts USE CATALOG, USE SCHEMA and SELECT on Gold.

## Summary

- Unity Catalog privileges define who may USE catalogs/schemas and SELECT, MODIFY or CREATE objects.
- Users need appropriate parent USE privileges plus object privileges; grant to groups rather than individuals.
- Avoid: Granting SELECT without parent USE privileges.
