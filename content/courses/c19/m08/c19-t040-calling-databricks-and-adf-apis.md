---
id: c19-t040
title: "Calling Databricks and ADF APIs"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [python, data-engineering, calling-databricks-and-adf-apis]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Understand relevant Python syntax and a practical scenario.
prerequisites: [c19-t039]
related: [c19-t041]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft with examples, pending full editorial and browser review.
---

## Interview Question

**Calling Databricks and ADF APIs**

## Short Interview Definition

Databricks and Azure Data Factory expose REST APIs for job or pipeline execution and status monitoring, requiring appropriate endpoints, credentials and API versions.

## Technical Definition

Databricks and Azure Data Factory expose REST APIs for job or pipeline execution and status monitoring, requiring appropriate endpoints, credentials and API versions.

## Detailed Explanation

Databricks and Azure Data Factory expose REST APIs for job or pipeline execution and status monitoring, requiring appropriate endpoints, credentials and API versions.

**Practical context:** Start an ADF pipeline run and poll its status using an authorized service identity.

## Simple Explanation

Start an ADF pipeline run and poll its status using an authorized service identity. The Python code or library performs a defined operation on records, files or services. Understanding its inputs and output makes the operation easier to troubleshoot.

## Why It Matters

Databricks and Azure Data Factory expose REST APIs for job or pipeline execution and status monitoring, requiring appropriate endpoints, credentials and API versions. Reliable data pipelines need repeatable results, input validation, clear error handling and secure access to sources.

## How It Works Internally

1. **Identify the input.** Determine the source records, file, DataFrame or API request.
2. **Apply the technique.** Databricks and Azure Data Factory expose REST APIs for job or pipeline execution and status monitoring, requiring appropriate endpoints, credentials and API versions.
3. **Observe the result.** Start an ADF pipeline run and poll its status using an authorized service identity.
4. **Validate.** Check row counts, types, duplicates, errors and whether retries are safe.

## Visual Explanation

Concept map for **Calling Databricks and ADF APIs**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Python for Data Engineering<br/>module: Cloud SDKs"] --> T(["Calling Databricks and ADF<br/>APIs"])
  T --> D["What it is<br/>Databricks and Azure Data Factory<br/>expose REST APIs for job or<br/>pipeline execution and status<br/>monitoring, requiring ..."]
  T --> W["Why it matters<br/>Databricks and Azure Data Factory<br/>expose REST APIs for job or<br/>pipeline execution and status ..."]
  D --> E["Real example<br/>Start an ADF pipeline run and poll<br/>its status using an authorized<br/>service identity."]
  D --> M["Watch out<br/>Ignoring input schema, missing<br/>fields or unexpected types."]
```

## Real-World Example

Start an ADF pipeline run and poll its status using an authorized service identity.

## Python Syntax and Verified Output

```python
payload={"runId":"run-42","status":"Succeeded"}
print(payload["status"])
```

**Actual output (executed locally):**

```text
Succeeded
```

## Platform-Specific Syntax Reference

```text
POST {adf_endpoint}/pipelines/{pipeline_name}/createRun?api-version={supported_api_version}
Authorization: Bearer {authorized_access_token}
Content-Type: application/json

{}

# Confirm the API version and endpoint against your Azure environment.
```

**Not executed:** Requires the relevant SDK, credentials, external service and version-specific verification. Never put secrets in public source code.

## Common Mistakes

- Ignoring input schema, missing fields or unexpected types.
- Treating an illustrative local example as a tested cloud integration.
- Retrying a non-idempotent write without duplicate protection.

## Troubleshooting

Reproduce the problem with a small known dataset. Inspect source availability, parsing, schema, transformations, permissions and output counts. Separate malformed data from transient network or service errors.

## Interview Questions

### Q: Calling Databricks and ADF APIs
> level: Basic | type: Definition

Databricks and Azure Data Factory expose REST APIs for job or pipeline execution and status monitoring, requiring appropriate endpoints, credentials and API versions.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Start an ADF pipeline run and poll its status using an authorized service identity.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Databricks and Azure Data Factory expose REST APIs for job or pipeline execution and status monitoring, requiring appropriate endpoints, credentials and API versions. Check the expected records or operation against the example.

</details>

## Practice

1. Run or inspect the provided example and predict its result.
2. Change one input and explain the expected behavior.
3. Describe one data-quality check and one failure-handling step.

## Summary

- Databricks and Azure Data Factory expose REST APIs for job or pipeline execution and status monitoring, requiring appropriate endpoints, credentials and API versions.
- Start an ADF pipeline run and poll its status using an authorized service identity.
