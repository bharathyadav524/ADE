---
id: c36-t009
title: Data access auditing
status: review
sample: false
difficulty: Advanced
version: '1.0.0'
updated: '2026-12-30'
tags:
- Cloud & Data Security
- Security and Observability
objectives:
- Explain Data access auditing in a production system
- Identify a practical control or signal for Data access auditing
prerequisites: []
related: []
glossary: []
changelog:
- Initial lesson
---

# Data access auditing

## Interview Question
What is Data access auditing, and how would you apply it to a production Azure data or AI system?

## Short Interview Definition
Audit logs record who accessed data, what action occurred and when; retention and integrity matter.

## Technical Definition
Audit logs record who accessed data, what action occurred and when; retention and integrity matter. Its effectiveness depends on explicit scope, evidence, ownership and verification rather than merely enabling a feature.

## Detailed Explanation
In a real platform, begin by identifying the protected asset or monitored service and its failure modes. For **Data access auditing**, use the following principle: Audit logs record who accessed data, what action occurred and when; retention and integrity matter. Document the boundary, select the control or signal, test expected and failure behavior, and record evidence for operators.

## Simple Explanation
Data access auditing helps teams prevent or understand a specific kind of production problem. Investigate an unexpected SELECT against a sensitive Gold table using identity and query logs.

## Why It Matters
A system can appear healthy while exposing data, silently missing records or giving unreliable answers. Data access auditing should be evaluated against a concrete failure scenario, not just a checklist.

## How It Works Internally
1. **Identify scope:** name the data, identity, model or service and its owner.
2. **Define expected behavior:** translate the requirement into a permission, control, measurable signal or response threshold.
3. **Apply and instrument:** configure the relevant Azure service or application component and capture correlation identifiers.
4. **Test failure:** simulate a denied request, bad input, delayed run or failed dependency in a safe environment.
5. **Review evidence:** inspect logs, metrics or audit records and refine the design when gaps appear.

## Visual Explanation

Concept map for **Data access auditing**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Security, Monitoring & Observability<br/>module: Cloud & Data Security"] --> T(["Data access auditing"])
  T --> D["What it is<br/>Audit logs record who accessed<br/>data, what action occurred and<br/>when, retention and integrity<br/>matter."]
  T --> W["Why it matters<br/>A system can appear healthy while<br/>exposing data, silently missing<br/>records or giving unreliable ..."]
  D --> E["Real example<br/>Investigate an unexpected SELECT<br/>against a sensitive Gold table<br/>using identity and query logs."]
  D --> M["Watch out<br/>Treating a configuration switch as<br/>proof that the entire workflow is<br/>secure or observable."]
```

## Real-World Example
Investigate an unexpected SELECT against a sensitive Gold table using identity and query logs.

## Comparison Table
| Approach | Result | Trade-off |
|---|---|---|
| Preventive control | Blocks an unwanted action before it happens | Needs accurate policy and testing |
| Detective signal | Exposes suspicious or failed behavior | Needs retention, alerts and ownership |
| Recovery procedure | Restores expected service after an incident | Must be rehearsed and documented |

## Common Mistakes
- Treating a configuration switch as proof that the entire workflow is secure or observable.
- Omitting service identities, dependencies, logs or recovery paths from the scope.
- Alerting without specifying an owner, escalation path or verification step.

## Troubleshooting
1. Reproduce the failure safely and capture the timestamp and correlation or run ID.
2. Check identity, access policy, connectivity and relevant service diagnostics before changing settings.
3. Compare expected behavior with observed evidence; make one reversible change and retest.
4. Document the root cause and add a regression check or alert where useful.

## Interview Questions

### 1. What does Data access auditing mean?
> level: Basic | type: Definition

Audit logs record who accessed data, what action occurred and when; retention and integrity matter.

### 2. How would you implement Data access auditing in Azure?
> level: Intermediate | type: Scenario-based

Start with the affected asset, choose a least-privilege control or measurable signal, instrument it, then verify both successful and failure paths. Investigate an unexpected SELECT against a sensitive Gold table using identity and query logs.

### 3. What would you investigate if Data access auditing failed?
> level: Advanced | type: Troubleshooting

Use timestamps, correlation IDs, access records and dependency health to isolate the failing boundary. Fix the cause and add a repeatable test.

## Check Your Understanding
<details><summary>What evidence proves this control or monitoring strategy works?</summary>
A successful normal-path test plus a controlled failure-path test, with recorded logs or metrics and a documented owner.
</details>

## Practice
1. Draw the actors, protected asset or monitored service, control point and evidence flow for **Data access auditing**.
2. Write one failure test and define what output, alert or audit record should appear.

## Summary
- Audit logs record who accessed data, what action occurred and when; retention and integrity matter.
- Investigate an unexpected SELECT against a sensitive Gold table using identity and query logs.
- **Watch out:** Never assume a configured feature proves end-to-end protection or observability without a failure-path test.
