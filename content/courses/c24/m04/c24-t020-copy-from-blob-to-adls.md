---
id: c24-t020
title: "Copy from Blob to ADLS"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, copy-from-blob-to-adls]
objectives:
  - "'Copy from Blob to ADLS' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t019]
related: [c24-t018, c24-t022]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Copy from Blob to ADLS**

## Short Interview Definition

Copying from Blob Storage to ADLS Gen2 uses Azure IR, binary or format-aware datasets, and file copy behaviors such as preserving folder structure.

## Technical Definition

Use **Binary** datasets when you only move files without parsing (fast, preserves files). Use DelimitedText/Parquet when converting formats. Options: recursive, wildcard, `copyBehavior` (PreserveHierarchy, FlattenHierarchy, MergeFiles), delete files after completion, preserve metadata/ACLs (ADLS). Authenticate with managed identity (Storage Blob Data Reader on source, Contributor on sink).

## Detailed Explanation

For big file sets, enable recursive with wildcards; for incremental, filter by last modified (see t058).

**Practical situation:** Copy `landing/vendorA/2026/12/*.csv` from Blob to ADLS `raw/vendorA/` with PreserveHierarchy.

## Simple Explanation

Moving boxes between two warehouses without opening them (Binary).

## Why It Matters

Simple but common lab and interview scenario.

## How It Works Internally

1. Grant MI roles on both accounts.
2. Create Binary datasets for source and sink.
3. Set wildcard and recursive.
4. Choose copyBehavior.
5. Run and verify file counts.

## Visual Explanation

This diagram shows how **Copy from Blob to ADLS** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  SA["Storage account (HNS enabled)"] --> C["container: datalake"]
  C --> B["/bronze/sales/2026/12/"]
  C --> S["/silver/sales/"]
  C --> G["/gold/"]
  ACL["POSIX ACLs per folder + RBAC"] -.-> B
```

## Real-World Example

A team switched from DelimitedText to Binary for a pure move and throughput improved because files were not parsed.

## Platform Syntax Reference

```json
"source": { "type": "BinarySource",
  "storeSettings": { "type": "AzureBlobStorageReadSettings", "recursive": true,
                     "wildcardFolderPath": "landing/vendorA", "wildcardFileName": "*.csv" } },
"sink":   { "type": "BinarySink",
  "storeSettings": { "type": "AzureBlobFSWriteSettings", "copyBehavior": "PreserveHierarchy" } }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Parsing files when only moving.
- Missing RBAC role for managed identity (403).

## Troubleshooting

403 AuthorizationPermissionMismatch → assign Storage Blob Data role to the factory MI and wait for propagation.

## Interview Questions

### Q: When do you use Binary dataset?
> level: Intermediate | type: Definition

When copying files as-is without parsing.

### Q: What does PreserveHierarchy do?
> level: Basic | type: Definition

Keeps the source folder structure in the sink.

### Q: Copy fails with 403 on ADLS. Fix?
> level: Intermediate | type: Troubleshooting

Grant Storage Blob Data Contributor to the factory managed identity on the sink.

## Check Your Understanding

<details>
<summary>Which dataset type is fastest for pure file moves?</summary>

**Answer:** Binary.

</details>

## Practice

1. Copy a folder of CSVs Blob → ADLS preserving folders.

## Summary

- Binary for pure moves.
- Wildcard + recursive for many files.
- MI roles on both stores.
