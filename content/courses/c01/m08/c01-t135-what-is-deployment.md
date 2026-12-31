---
id: c01-t135
title: "What is Deployment?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [software-engineering, deployment, cicd]
objectives:
  - "Define deployment and environments."
  - "Explain CI/CD and release strategies."
  - "Plan a safe rollback."
prerequisites: [c01-t134]
related: [c01-t136]
glossary:
  - term: "Deployment"
    definition: "Releasing a version of software or pipelines into an environment where it runs, ideally through an automated pipeline."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Deployment?**

## Technical Definition

**Deployment** is the process of **releasing a specific version of software, configuration or pipelines into a target environment** (dev, test, prod) so it runs for users. Modern teams automate it with **CI/CD**: **Continuous Integration** builds and tests every change; **Continuous Delivery/Deployment** promotes the **same tested artifact** through environments, with approvals, environment-specific configuration and strategies such as **blue-green**, **canary** and **rolling** releases, plus a **rollback** plan.

## Simple Explanation

Deployment is moving the finished dish from the test kitchen to the restaurant counter — in a repeatable, checked way, with a plan to take it back if customers complain.

## Why It Matters

Data engineers deploy ADF factories (ARM/Bicep templates), Databricks jobs (Asset Bundles), SQL schemas (DACPAC) and portals like ADE (GitHub Actions → Pages). Manual, click-based deployments cause drift and outages; CI/CD makes releases boring and safe.

## How It Works Internally

1. A merge to `main` triggers the CI build: lint, unit tests, package an **artifact**.
2. CD deploys the artifact to **dev/test**, runs integration tests.
3. An approval gate promotes it to **production**.
4. Environment variables/Key Vault supply per-environment settings.
5. Monitoring confirms health; if not, **roll back** to the previous artifact.

## Visual Explanation

![A CI/CD pipeline](images/courses/c01/cicd-pipeline.svg "A CI/CD pipeline")

## Practical Implementation

Try it yourself:

```python
ENVIRONMENTS = {
    "dev":  {"storage": "adedevlake",  "approval": False},
    "test": {"storage": "adetestlake", "approval": False},
    "prod": {"storage": "adeprodlake", "approval": True},
}
artifact = {"name": "ade-pipelines", "version": "2.0.0", "tests_passed": True}

def deploy(env, approved=False):
    cfg = ENVIRONMENTS[env]
    if not artifact["tests_passed"]:
        return f"{env}: blocked - tests failed"
    if cfg["approval"] and not approved:
        return f"{env}: waiting for approval"
    return f"{env}: deployed {artifact['name']} {artifact['version']} -> {cfg['storage']}"

print(deploy("dev")); print(deploy("test")); print(deploy("prod")); print(deploy("prod", approved=True))
```

## Expected Output

```output
dev: deployed ade-pipelines 2.0.0 -> adedevlake
test: deployed ade-pipelines 2.0.0 -> adetestlake
prod: waiting for approval
prod: deployed ade-pipelines 2.0.0 -> adeprodlake
```

The same artifact version moves through every environment; only configuration (storage account) changes.

## Comparisons

| Strategy | How it works | Benefit |
|---|---|---|
| Rolling | Replace instances gradually | No full downtime |
| Blue-green | Switch traffic from old (blue) to new (green) | Instant rollback |
| Canary | Send a small % of traffic to new version first | Limits blast radius |
| Recreate | Stop old, start new | Simple; has downtime |

## Common Mistakes

- Building separately for each environment (what you tested is not what you deploy).
- Hard-coded environment values in code.
- No rollback plan or untested rollback.
- Deploying on Friday evening without monitoring.

## Interview Questions

### Q: What is deployment?
> level: Basic | type: Definition | exp: Fresher

Releasing a version of software, configuration or pipelines into a target environment where it runs, ideally through automated CI/CD.

### Q: What is the difference between continuous delivery and continuous deployment?
> level: Intermediate | type: Comparison | exp: 1–2 years

Continuous delivery keeps every change ready to release and deploys to production after a manual approval. Continuous deployment automatically deploys every change that passes tests to production.

### Q: How do you deploy Azure Data Factory changes across environments?
> level: Intermediate | type: Production engineering | exp: 1–2 years

Develop in Git-integrated dev factory, create a PR to main, generate ARM templates (npm-based automated publish), and use Azure DevOps/GitHub Actions to deploy them to test and prod with environment-specific parameter files, stopping/starting triggers around deployment, with approvals between stages.

## Practice

1. Write the stages of a pipeline that deploys this ADE portal.
2. Describe how you would roll back a bad Databricks job release.

## Summary

- Deployment = **release a version into an environment**.
- CI builds/tests; CD promotes the same artifact.
- Always have a rollback plan.
