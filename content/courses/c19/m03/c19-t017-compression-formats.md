---
id: c19-t017
title: "Compression formats"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [python, data-engineering, compression-formats]
objectives:
  - Explain the concept accurately in a short interview answer.
  - Understand relevant Python syntax and a practical scenario.
prerequisites: [c19-t016]
related: [c19-t018]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft with examples, pending full editorial and browser review.
---

## Interview Question

**Compression formats**

## Short Interview Definition

Compression codecs such as gzip, bz2 and zstd reduce file size at the cost of CPU; file format and reader support determine compatibility.

## Technical Definition

Compression codecs such as gzip, bz2 and zstd reduce file size at the cost of CPU; file format and reader support determine compatibility.

## Detailed Explanation

Compression codecs such as gzip, bz2 and zstd reduce file size at the cost of CPU; file format and reader support determine compatibility.

**Practical context:** Compress a text export using gzip before archiving.

## Simple Explanation

Compress a text export using gzip before archiving. The Python code or library performs a defined operation on records, files or services. Understanding its inputs and output makes the operation easier to troubleshoot.

## Why It Matters

Compression codecs such as gzip, bz2 and zstd reduce file size at the cost of CPU; file format and reader support determine compatibility. Reliable data pipelines need repeatable results, input validation, clear error handling and secure access to sources.

## How It Works Internally

1. **Identify the input.** Determine the source records, file, DataFrame or API request.
2. **Apply the technique.** Compression codecs such as gzip, bz2 and zstd reduce file size at the cost of CPU; file format and reader support determine compatibility.
3. **Observe the result.** Compress a text export using gzip before archiving.
4. **Validate.** Check row counts, types, duplicates, errors and whether retries are safe.

## Visual Explanation

Concept map for **Compression formats**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Python for Data Engineering<br/>module: Working with Files & Formats"] --> T(["Compression formats"])
  T --> D["What it is<br/>Compression codecs such as gzip,<br/>bz2 and zstd reduce file size at<br/>the cost of CPU, file format and<br/>reader support ..."]
  T --> W["Why it matters<br/>Compression codecs such as gzip,<br/>bz2 and zstd reduce file size at<br/>the cost of CPU, file format and<br/>..."]
  D --> E["Real example<br/>Compress a text export using gzip<br/>before archiving."]
  D --> M["Watch out<br/>Ignoring input schema, missing<br/>fields or unexpected types."]
```

## Real-World Example

Compress a text export using gzip before archiving.

## Python Syntax and Verified Output

```python
import gzip
s=gzip.compress(b"hello hello hello")
print(gzip.decompress(s).decode())
```

**Actual output (executed locally):**

```text
hello hello hello
```

## Common Mistakes

- Ignoring input schema, missing fields or unexpected types.
- Treating an illustrative local example as a tested cloud integration.
- Retrying a non-idempotent write without duplicate protection.

## Troubleshooting

Reproduce the problem with a small known dataset. Inspect source availability, parsing, schema, transformations, permissions and output counts. Separate malformed data from transient network or service errors.

## Interview Questions

### Q: Compression formats
> level: Basic | type: Definition

Compression codecs such as gzip, bz2 and zstd reduce file size at the cost of CPU; file format and reader support determine compatibility.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Compress a text export using gzip before archiving.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Compression codecs such as gzip, bz2 and zstd reduce file size at the cost of CPU; file format and reader support determine compatibility. Check the expected records or operation against the example.

</details>

## Practice

1. Run or inspect the provided example and predict its result.
2. Change one input and explain the expected behavior.
3. Describe one data-quality check and one failure-handling step.

## Summary

- Compression codecs such as gzip, bz2 and zstd reduce file size at the cost of CPU; file format and reader support determine compatibility.
- Compress a text export using gzip before archiving.
