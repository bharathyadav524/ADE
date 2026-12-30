---
id: c24-t088
title: "Azure DevOps pipelines for ADF"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, azure-devops-pipelines-for-adf]
objectives:
  - "'Azure DevOps pipelines for ADF' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t087]
related: [c24-t087, c24-t089]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Azure DevOps pipelines for ADF**

## Short Interview Definition

Azure DevOps pipelines automate ADF build (validate + generate ARM) and release (deploy to test/prod with approvals).

## Technical Definition

Build: use npm package @microsoft/azure-data-factory-utilities to validate and export ARM templates from the main branch (automated publish), publish as artifact. Release: stages per env, Azure PowerShell pre/post script to stop/start triggers, ARM deployment task, approvals and service connections.

## Detailed Explanation

Automated publish removes manual Publish button dependency.

## Simple Explanation

An automatic conveyor belt from workshop to showroom with checks.

## Why It Matters

DevOps knowledge for data engineers.

## How It Works Internally

1. Trigger on main.
2. npm validate/export.
3. Artifact.
4. Deploy test.
5. Approve.
6. Deploy prod.

## Visual Explanation

Concept map for **Azure DevOps pipelines for ADF**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Git & CI/CD"] --> T(["Azure DevOps pipelines for<br/>ADF"])
  T --> D["What it is<br/>Build: use npm package<br/>@microsoft/azure-data-factory-utilities<br/>to validate and export ARM<br/>templates from the main ..."]
  T --> W["Why it matters<br/>DevOps knowledge for data<br/>engineers."]
  D --> E["Real example<br/>Every PR merge produces a<br/>validated artifact, prod requires<br/>lead approval."]
  D --> M["Watch out<br/>Service connection lacks<br/>permissions."]
```

## Real-World Example

Every PR merge produces a validated artifact; prod requires lead approval.

## Platform Syntax Reference

```yaml
# Reference only (not executed)
steps:
- task: Npm@1
  inputs: { command: 'custom', workingDir: '$(Build.Repository.LocalPath)/build',
            customCommand: 'run build export $(Build.Repository.LocalPath) /subscriptions/<sub>/resourceGroups/rg-data-dev/providers/Microsoft.DataFactory/factories/adf-dev "ArmTemplate"' }
- task: PublishPipelineArtifact@1
  inputs: { targetPath: '$(Build.Repository.LocalPath)/build/ArmTemplate', artifact: 'ArmTemplates' }
```

**Not executed:** Requires Azure DevOps.

## Common Mistakes

- Service connection lacks permissions.
- No approvals for prod.

## Troubleshooting

Build fails validation → open the reported resource; fix references/missing datasets.

## Interview Questions

### Q: Describe ADF CI/CD in Azure DevOps.
> level: Advanced | type: Scenario-based

npm build exports ARM, release deploys per env with trigger stop/start and approvals.

### Q: What is automated publish?
> level: Advanced | type: Definition

Using the npm utilities package to generate ARM without Publish button.

### Q: Release fails with authorization error?
> level: Intermediate | type: Troubleshooting

Service connection RBAC.

## Check Your Understanding

<details>
<summary>Package used for automated publish?</summary>

**Answer:** @microsoft/azure-data-factory-utilities.

</details>

## Practice

1. Sketch build and release stages.

## Summary

- Build exports ARM.
- Release per env.
- Approvals.
