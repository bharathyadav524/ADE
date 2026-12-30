---
id: c24-t008
title: "What is a dataset?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-a-dataset]
objectives:
  - "'What is a dataset?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t007]
related: [c24-t009, c24-t027]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is a dataset?**

## Short Interview Definition

A dataset is a named reference to the data an activity reads or writes, such as a table, a folder or a file, including format and schema details. It uses a linked service for the connection.

## Technical Definition

A dataset JSON has `linkedServiceName`, `type` (for example `AzureSqlTable`, `DelimitedText`, `Parquet`, `Json`), `typeProperties` (table name, location: container/folderPath/fileName, format options) and optional `schema` and `parameters`. Copy, Lookup, Get Metadata and Delete activities use datasets. Mapping Data Flows can use datasets or inline datasets.

## Detailed Explanation

Linked service = **how to connect** (server, auth). Dataset = **what data** (which table, which folder, which format).

Use **parameterized generic datasets** (for example one `ds_adls_parquet` with container/folder/file parameters) instead of one dataset per table.

**Practical situation:** `ds_sql_table` with parameters schema and table, and `ds_adls_parquet` with parameters folder and file, serve 200 tables in a metadata-driven pipeline.

## Simple Explanation

The linked service is the address of a library; the dataset is the exact shelf and book you want.

## Why It Matters

Dataset design affects how reusable your pipelines are.

## How It Works Internally

1. Create a linked service.
2. Create a dataset of the right type on it.
3. Set location/table and format.
4. Add parameters for dynamic paths.
5. Reference the dataset in activities, passing parameter values.

## Visual Explanation

Concept map for **What is a dataset?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Core Components"] --> T(["What is a dataset?"])
  T --> D["What it is<br/>A dataset JSON has<br/>linkedServiceName, type (for<br/>example AzureSqlTable,<br/>DelimitedText, Parquet, Json),<br/>typeProperties ..."]
  T --> W["Why it matters<br/>Dataset design affects how<br/>reusable your pipelines are."]
  D --> E["Real example<br/>Replacing 150 table-specific<br/>datasets with 2 parameterized<br/>datasets cut deployment errors and<br/>review time."]
  D --> M["Watch out<br/>One dataset per table or file."]
```

## Real-World Example

Replacing 150 table-specific datasets with 2 parameterized datasets cut deployment errors and review time.

## Platform Syntax Reference

```json
{
  "name": "ds_adls_parquet",
  "properties": {
    "linkedServiceName": { "referenceName": "ls_adls", "type": "LinkedServiceReference" },
    "parameters": { "folder": { "type": "string" }, "file": { "type": "string" } },
    "type": "Parquet",
    "typeProperties": {
      "location": { "type": "AzureBlobFSLocation", "fileSystem": "raw",
                    "folderPath": { "value": "@dataset().folder", "type": "Expression" },
                    "fileName":   { "value": "@dataset().file",   "type": "Expression" } },
      "compressionCodec": "snappy" }
  }
}
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- One dataset per table or file.
- Importing a fixed schema into a generic dataset, which breaks other tables.
- Confusing dataset with linked service.

## Troubleshooting

If Copy fails with 'path not found', check the evaluated dataset parameter values in the activity input JSON in Monitor.

## Interview Questions

### Q: What is a dataset?
> level: Basic | type: Definition

A named reference to data (table, folder, file) with format details, using a linked service for the connection.

### Q: Dataset vs linked service?
> level: Basic | type: Comparison

Linked service = connection info; dataset = the specific data and its format.

### Q: How do you avoid creating hundreds of datasets?
> level: Intermediate | type: Scenario-based

Use parameterized generic datasets and pass values from pipeline parameters or a control table.

## Check Your Understanding

<details>
<summary>Where do you define the folder path of a Parquet file?</summary>

**Answer:** In the dataset (location), often as a parameter.

</details>

## Practice

1. Create one generic SQL table dataset with schema/table parameters.
2. Use it in two Copy activities for two tables.

## Summary

- Dataset = which data + format.
- Linked service = how to connect.
- Parameterize datasets for reuse.
