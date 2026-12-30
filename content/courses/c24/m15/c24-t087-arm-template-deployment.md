---
id: c24-t087
title: "ARM template deployment"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, arm-template-deployment]
objectives:
  - "'ARM template deployment' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t086]
related: [c24-t085, c24-t088, c24-t089]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**ARM template deployment**

## Short Interview Definition

ADF is deployed between environments as ARM templates generated from the factory's JSON, with parameters for environment-specific values.

## Technical Definition

Templates: ARMTemplateForFactory.json + ARMTemplateParametersForFactory.json (and linked templates for large factories). Custom parameterization via arm-template-parameters-definition.json. Deploy with ARM deployment task (incremental mode). Stop triggers before and restart after (pre/post-deployment script); handle deleted resources.

## Detailed Explanation

Never hand-edit prod; always deploy templates.

## Simple Explanation

A building blueprint used to build identical buildings in different cities with local addresses.

## Why It Matters

Core CI/CD question.

## How It Works Internally

1. Generate ARM templates.
2. Override parameters per env.
3. Stop triggers.
4. Deploy (incremental).
5. Start triggers.

## Visual Explanation

This diagram shows how **ARM template deployment** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  CODE["main.bicep / main.tf in Git"] --> PLAN["what-if / terraform plan"]
  PLAN --> REV["PR review"]
  REV --> APPLY["deploy / apply"]
  APPLY --> AZ["Azure resources"]
  STATE[("state / deployment history")] -.-> APPLY
```

## Real-World Example

Prod deployments run in 4 minutes with triggers safely stopped.

## Platform Syntax Reference

```powershell
# Reference only: deploy ARM template to test factory
New-AzResourceGroupDeployment -ResourceGroupName rg-data-test `
  -TemplateFile ARMTemplateForFactory.json `
  -TemplateParameterFile ARMTemplateParametersForFactory.test.json -Mode Incremental
```

**Not executed:** Requires Azure/SHIR environment.

## Common Mistakes

- Complete mode deleting resources.
- Not stopping triggers.

## Troubleshooting

Deployment fails 'trigger is active' → stop triggers first.

## Interview Questions

### Q: How do you deploy ADF?
> level: Advanced | type: Definition

ARM templates with environment parameters via CI/CD.

### Q: Why stop triggers?
> level: Intermediate | type: Scenario-based

Active triggers block updates.

### Q: Parameterize custom properties?
> level: Advanced | type: Definition

arm-template-parameters-definition.json.

## Check Your Understanding

<details>
<summary>Deployment mode?</summary>

**Answer:** Incremental.

</details>

## Practice

1. Generate ARM templates and inspect parameters.

## Summary

- ARM templates.
- Env parameters.
- Stop/start triggers.
