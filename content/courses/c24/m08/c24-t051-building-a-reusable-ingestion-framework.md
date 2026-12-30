---
id: c24-t051
title: "Building a reusable ingestion framework"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, building-a-reusable-ingestion-framework]
objectives:
  - "'Building a reusable ingestion framework' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t050]
related: [c24-t048, c24-t075, c24-t092]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Building a reusable ingestion framework**

## Short Interview Definition

A reusable ingestion framework is a set of generic pipelines, datasets, control/audit tables and logging that onboard any source with configuration only.

## Technical Definition

Components: master pipeline (Lookup systems), child per system/table, generic datasets/linked services, watermark handling, audit logging (start/end/rows/status/RunId), error handling (try-catch + Fail), alerts, re-run of failed only, and CI/CD with environment parameters.

## Detailed Explanation

Design for restartability: each table run is idempotent (overwrite partition or upsert) so failed items can rerun safely.

## Simple Explanation

A standard factory line: new products are added by changing settings, not building new machines.

## Why It Matters

Senior-level design question.

## How It Works Internally

1. Master reads systems.
2. Child reads tables and loops.
3. Copy + transform + log.
4. On failure log + continue others.
5. Final step reports failures.

## Visual Explanation

Concept map for **Building a reusable ingestion framework**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Metadata-Driven Pipelines"] --> T(["Building a reusable<br/>ingestion framework"])
  T --> D["What it is<br/>Components: master pipeline<br/>(Lookup systems), child per<br/>system/table, generic<br/>datasets/linked services,<br/>watermark ..."]
  T --> W["Why it matters<br/>Senior-level design question."]
  D --> E["Real example<br/>A framework onboarded 1,200 tables<br/>across 9 systems with ~10<br/>pipelines."]
  D --> M["Watch out<br/>Not idempotent, so reruns<br/>duplicate data."]
```

## Real-World Example

A framework onboarded 1,200 tables across 9 systems with ~10 pipelines.

## Common Mistakes

- Not idempotent, so reruns duplicate data.
- No 'rerun failed only' option.

## Troubleshooting

Rerun failed items by querying audit for status='Failed' of a run and feeding them to the loop.

## Interview Questions

### Q: Design a reusable ingestion framework.
> level: Advanced | type: Scenario-based

Control/audit tables, master-child pipelines, generic datasets, watermarking, logging, try-catch, alerts, CI/CD.

### Q: How do you make reruns safe?
> level: Advanced | type: Scenario-based

Idempotent writes: overwrite partitions or upsert.

### Q: How do you rerun only failures?
> level: Advanced | type: Scenario-based

Lookup failed rows from audit and loop over them.

## Check Your Understanding

<details>
<summary>Key property for safe reruns?</summary>

**Answer:** Idempotency.

</details>

## Practice

1. Draw your framework with master, child and audit.

## Summary

- Config + generic pipelines + audit.
- Idempotent.
- Rerun failed only.
