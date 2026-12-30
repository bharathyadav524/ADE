---
id: c36-t015
title: Sensitive data exposure
status: review
sample: false
difficulty: Advanced
version: '1.0.0'
updated: '2026-12-30'
tags:
- AI Security
- Security and Observability
objectives:
- Explain Sensitive data exposure in a production system
- Identify a practical control or signal for Sensitive data exposure
prerequisites: []
related: []
glossary: []
changelog:
- Initial lesson
---

# Sensitive data exposure

## Interview Question
What is Sensitive data exposure, and how would you apply it to a production Azure data or AI system?

## Short Interview Definition
Sensitive data exposure occurs when a model or pipeline leaks credentials, personal records or restricted context.

## Technical Definition
Sensitive data exposure occurs when a model or pipeline leaks credentials, personal records or restricted context. Its effectiveness depends on explicit scope, evidence, ownership and verification rather than merely enabling a feature.

## Detailed Explanation
In a real platform, begin by identifying the protected asset or monitored service and its failure modes. For **Sensitive data exposure**, use the following principle: Sensitive data exposure occurs when a model or pipeline leaks credentials, personal records or restricted context. Document the boundary, select the control or signal, test expected and failure behavior, and record evidence for operators.

## Simple Explanation
Sensitive data exposure helps teams prevent or understand a specific kind of production problem. Filter retrieved documents by user permissions before sending them to an LLM.

## Why It Matters
A system can appear healthy while exposing data, silently missing records or giving unreliable answers. Sensitive data exposure should be evaluated against a concrete failure scenario, not just a checklist.

## How It Works Internally
1. **Identify scope:** name the data, identity, model or service and its owner.
2. **Define expected behavior:** translate the requirement into a permission, control, measurable signal or response threshold.
3. **Apply and instrument:** configure the relevant Azure service or application component and capture correlation identifiers.
4. **Test failure:** simulate a denied request, bad input, delayed run or failed dependency in a safe environment.
5. **Review evidence:** inspect logs, metrics or audit records and refine the design when gaps appear.

## Visual Explanation

This diagram shows how **Sensitive data exposure** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  ATK["attacker"] --> PI["prompt injection"]
  ATK --> DP["data poisoning of training / index"]
  ATK --> MT["model extraction via many queries"]
  ATK --> LEAK["sensitive data exposure"]
  PI & DP & MT & LEAK --> DEF["defenses: input/output filters, ACLs, rate limits, monitoring, red teaming"]
```

## Real-World Example
Filter retrieved documents by user permissions before sending them to an LLM.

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

### 1. What does Sensitive data exposure mean?
> level: Basic | type: Definition

Sensitive data exposure occurs when a model or pipeline leaks credentials, personal records or restricted context.

### 2. How would you implement Sensitive data exposure in Azure?
> level: Intermediate | type: Scenario-based

Start with the affected asset, choose a least-privilege control or measurable signal, instrument it, then verify both successful and failure paths. Filter retrieved documents by user permissions before sending them to an LLM.

### 3. What would you investigate if Sensitive data exposure failed?
> level: Advanced | type: Troubleshooting

Use timestamps, correlation IDs, access records and dependency health to isolate the failing boundary. Fix the cause and add a repeatable test.

## Check Your Understanding
<details><summary>What evidence proves this control or monitoring strategy works?</summary>
A successful normal-path test plus a controlled failure-path test, with recorded logs or metrics and a documented owner.
</details>

## Practice
1. Draw the actors, protected asset or monitored service, control point and evidence flow for **Sensitive data exposure**.
2. Write one failure test and define what output, alert or audit record should appear.

## Summary
- Sensitive data exposure occurs when a model or pipeline leaks credentials, personal records or restricted context.
- Filter retrieved documents by user permissions before sending them to an LLM.
- **Watch out:** Never assume a configured feature proves end-to-end protection or observability without a failure-path test.
