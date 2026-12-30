---
id: c27-t008
title: "Quarantining bad data"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, quarantining-bad-data]
objectives:
  - "Explain Quarantining bad data in an interview."
  - "Apply it in a governed production data platform."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 27 review draft.
---
## Interview Question

**Quarantining bad data**

## Short Interview Definition

Quarantine is a separate dataset for invalid records with reason, source and run metadata so they can be corrected or replayed.

## Technical Definition

Split valid and invalid rows; write invalid rows to restricted quarantine with rule ID, ingestion timestamp and original payload.

## Detailed Explanation

Quarantine is a separate dataset for invalid records with reason, source and run metadata so they can be corrected or replayed.

**How it works:** Split valid and invalid rows; write invalid rows to restricted quarantine with rule ID, ingestion timestamp and original payload.

**Example:** Send bad address records to quarantine while processing valid customers.

## Simple Explanation

The core idea of quarantining bad data is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Send bad address records to quarantine while processing valid customers.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Split valid and invalid rows; write invalid rows to restricted quarantine with rule ID, ingestion timestamp and original payload.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

Concept map for **Quarantining bad data**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Quality, Governance & Security<br/>module: Data Quality"] --> T(["Quarantining bad data"])
  T --> D["What it is<br/>Split valid and invalid rows,<br/>write invalid rows to restricted<br/>quarantine with rule ID, ingestion<br/>timestamp and ..."]
  T --> W["Why it matters<br/>Send bad address records to<br/>quarantine while processing valid<br/>customers."]
  D --> E["Real example<br/>Send bad address records to<br/>quarantine while processing valid<br/>customers."]
  D --> M["Watch out<br/>Discarding bad records permanently<br/>or exposing PII in quarantine."]
```

## Real-World Example

Send bad address records to quarantine while processing valid customers.

## Common Mistakes

- Discarding bad records permanently or exposing PII in quarantine.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Discarding bad records permanently or exposing PII in quarantine. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Quarantining bad data?
> level: Basic | type: Definition

Quarantine is a separate dataset for invalid records with reason, source and run metadata so they can be corrected or replayed.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Split valid and invalid rows; write invalid rows to restricted quarantine with rule ID, ingestion timestamp and original payload.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Send bad address records to quarantine while processing valid customers. Watch for: Discarding bad records permanently or exposing PII in quarantine.

## Check Your Understanding

<details>
<summary>What is a key risk in quarantining bad data?</summary>

**Answer:** Discarding bad records permanently or exposing PII in quarantine.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for quarantining bad data.
2. Design a validation or access test for: Send bad address records to quarantine while processing valid customers.

## Summary

- Quarantine is a separate dataset for invalid records with reason, source and run metadata so they can be corrected or replayed.
- Split valid and invalid rows; write invalid rows to restricted quarantine with rule ID, ingestion timestamp and original payload.
- **Avoid:** Discarding bad records permanently or exposing PII in quarantine.
