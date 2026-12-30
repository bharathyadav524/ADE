---
id: c19-t033
title: "Configuration management"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [python, data-engineering, configuration-management]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Understand relevant Python syntax and a practical scenario.
prerequisites: [c19-t032]
related: [c19-t034]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft with examples, pending full editorial and browser review.
---

## Interview Question

**Configuration management**

## Short Interview Definition

Configuration management keeps environment-dependent values outside source code, using environment variables, validated configuration files and secret stores.

## Technical Definition

Configuration management keeps environment-dependent values outside source code, using environment variables, validated configuration files and secret stores.

## Detailed Explanation

Configuration management keeps environment-dependent values outside source code, using environment variables, validated configuration files and secret stores.

**Practical context:** Set an API base URL in configuration and read the token from a secret store.

## Simple Explanation

Set an API base URL in configuration and read the token from a secret store. The Python code or library performs a defined operation on records, files or services. Understanding its inputs and output makes the operation easier to troubleshoot.

## Why It Matters

Configuration management keeps environment-dependent values outside source code, using environment variables, validated configuration files and secret stores. Reliable data pipelines need repeatable results, input validation, clear error handling and secure access to sources.

## How It Works Internally

1. **Identify the input.** Determine the source records, file, DataFrame or API request.
2. **Apply the technique.** Configuration management keeps environment-dependent values outside source code, using environment variables, validated configuration files and secret stores.
3. **Observe the result.** Set an API base URL in configuration and read the token from a secret store.
4. **Validate.** Check row counts, types, duplicates, errors and whether retries are safe.

## Visual Explanation

Concept map for **Configuration management**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Python for Data Engineering<br/>module: Pipeline Code Quality"] --> T(["Configuration management"])
  T --> D["What it is<br/>Configuration management keeps<br/>environment-dependent values<br/>outside source code, using<br/>environment variables, validated<br/>..."]
  T --> W["Why it matters<br/>Configuration management keeps<br/>environment-dependent values<br/>outside source code, using<br/>environment ..."]
  D --> E["Real example<br/>Set an API base URL in<br/>configuration and read the token<br/>from a secret store."]
  D --> M["Watch out<br/>Ignoring input schema, missing<br/>fields or unexpected types."]
```

## Real-World Example

Set an API base URL in configuration and read the token from a secret store.

## Python Syntax and Verified Output

```python
import os
print(os.getenv("PORTAL_ENV","development"))
```

**Actual output (executed locally):**

```text
development
```

## Common Mistakes

- Ignoring input schema, missing fields or unexpected types.
- Treating an illustrative local example as a tested cloud integration.
- Retrying a non-idempotent write without duplicate protection.

## Troubleshooting

Reproduce the problem with a small known dataset. Inspect source availability, parsing, schema, transformations, permissions and output counts. Separate malformed data from transient network or service errors.

## Interview Questions

### Q: Configuration management
> level: Basic | type: Definition

Configuration management keeps environment-dependent values outside source code, using environment variables, validated configuration files and secret stores.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Set an API base URL in configuration and read the token from a secret store.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Configuration management keeps environment-dependent values outside source code, using environment variables, validated configuration files and secret stores. Check the expected records or operation against the example.

</details>

## Practice

1. Run or inspect the provided example and predict its result.
2. Change one input and explain the expected behavior.
3. Describe one data-quality check and one failure-handling step.

## Summary

- Configuration management keeps environment-dependent values outside source code, using environment variables, validated configuration files and secret stores.
- Set an API base URL in configuration and read the token from a secret store.
