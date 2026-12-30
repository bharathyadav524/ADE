---
id: c17-t006
title: "What are data sources?"
status: review
sample: false
difficulty: Beginner
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, what-are-data-sources]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t005]
related: [c17-t007]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**What are data sources?**

## Technical Definition

A data source is a system that originates or exposes records for ingestion, such as databases, files, APIs, logs or event streams.

## Detailed Explanation

Each source has its own schema, authentication, change rate, completeness and delivery guarantees.

**How the concept is applied:** Orders come from SQL Server; exchange rates come from an HTTPS API.

## Simple Explanation

Orders come from SQL Server; exchange rates come from an HTTPS API. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

A data source is a system that originates or exposes records for ingestion, such as databases, files, APIs, logs or event streams. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** Orders come from SQL Server; exchange rates come from an HTTPS API.
2. **Mechanism:** Each source has its own schema, authentication, change rate, completeness and delivery guarantees.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Worked Example Table

| Input or component | Operation | Result |
|---|---|---|
| What are data sources? | Each source has its own schema, authentication, change rate, completeness and delivery guarantees. | Orders come from SQL Server; exchange rates come from an HTTPS API. |

## Visual Explanation

Concept map for **What are data sources?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Engineering Fundamentals<br/>module: Data Sources & Types"] --> T(["What are data sources?"])
  T --> D["What it is<br/>A data source is a system that<br/>originates or exposes records for<br/>ingestion, such as databases,<br/>files, APIs, logs or ..."]
  T --> W["Why it matters<br/>A data source is a system that<br/>originates or exposes records for<br/>ingestion, such as databases ..."]
  D --> E["Real example<br/>Orders come from SQL Server,<br/>exchange rates come from an HTTPS<br/>API."]
  D --> M["Watch out<br/>Assuming that moving records<br/>guarantees their accuracy or<br/>completeness."]
```

## Real-World Example

Orders come from SQL Server; exchange rates come from an HTTPS API.

## Common Mistakes

- Assuming that moving records guarantees their accuracy or completeness.
- Ignoring schema evolution, retries or duplicate records.
- Confusing a conceptual architecture with a particular product implementation.

## Troubleshooting

Start with the input and expected output in this lesson. Inspect record counts, schema, relevant keys, permissions and logs. Test the transformation or retrieval step on a small dataset, then rerun safely after identifying the cause.

## Interview Questions

### Q: What are data sources?
> level: Basic | type: Definition

A data source is a system that originates or exposes records for ingestion, such as databases, files, APIs, logs or event streams.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Each source has its own schema, authentication, change rate, completeness and delivery guarantees.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

Orders come from SQL Server; exchange rates come from an HTTPS API.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** A data source is a system that originates or exposes records for ingestion, such as databases, files, APIs, logs or event streams. **Example:** Orders come from SQL Server; exchange rates come from an HTTPS API.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- A data source is a system that originates or exposes records for ingestion, such as databases, files, APIs, logs or event streams.
- Each source has its own schema, authentication, change rate, completeness and delivery guarantees.
