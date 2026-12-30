---
id: c01-t137
title: Why Do We Need Cloud Computing?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- cloud-infrastructure-foundations
- why-do-we-need-cloud-computing
objectives:
- Define why do we need cloud computing in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t136
related:
- c01-t138
glossary:
- term: Why Do We Need Cloud Computing
  definition: Cloud computing reduces upfront infrastructure ownership and enables rapid provisioning and elasticity.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**Why Do We Need Cloud Computing?**

## Technical Definition

Cloud computing reduces upfront infrastructure ownership and enables rapid provisioning and elasticity.

## Detailed Explanation

Automation provisions resources, meters usage and scales capacity.

**Important distinction:** Pay-as-you-go can become expensive without cost controls.

## Simple Explanation

Think about this example: A seasonal application adds capacity during peak traffic. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A seasonal application adds capacity during peak traffic. Understanding the mechanism helps explain why the system behaves this way: Automation provisions resources, meters usage and scales capacity.

## How It Works Internally

1. **Identify the system or input.** A seasonal application adds capacity during peak traffic.
2. **Understand the mechanism.** Automation provisions resources, meters usage and scales capacity.
3. **Check the result and limitations.** Pay-as-you-go can become expensive without cost controls.

## Visual Explanation

This diagram shows how **Why Do We Need Cloud Computing?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  subgraph RESP["Who manages what"]
    ON["On-premises<br/>you manage everything"]
    IAAS["IaaS<br/>you: OS, runtime, app, data"]
    PAAS["PaaS<br/>you: app + data"]
    SAAS["SaaS<br/>you: data + users"]
  end
  ON --> IAAS --> PAAS --> SAAS
  IAAS -.-> E1["Azure VMs"]
  PAAS -.-> E2["App Service, Azure SQL"]
  SAAS -.-> E3["Microsoft 365"]
```

## Real-World Example

A seasonal application adds capacity during peak traffic.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **Why Do We Need Cloud Computing** | Cloud computing reduces upfront infrastructure ownership and enables rapid provisioning and elasticity. |
| **Important limitation or related concept** | Pay-as-you-go can become expensive without cost controls. |

## Common Mistakes

- Pay-as-you-go can become expensive without cost controls.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: Why Do We Need Cloud Computing?
> level: Basic | type: Definition | exp: Fresher

Cloud computing reduces upfront infrastructure ownership and enables rapid provisioning and elasticity.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

Automation provisions resources, meters usage and scales capacity.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Pay-as-you-go can become expensive without cost controls. For example, A seasonal application adds capacity during peak traffic.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: Automation provisions resources, meters usage and scales capacity.
3. Describe why this example is useful: A seasonal application adds capacity during peak traffic.

## Summary

- Cloud computing reduces upfront infrastructure ownership and enables rapid provisioning and elasticity.
- Pay-as-you-go can become expensive without cost controls.
