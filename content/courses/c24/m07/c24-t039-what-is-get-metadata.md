---
id: c24-t039
title: "What is Get Metadata?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-get-metadata]
objectives:
  - "'What is Get Metadata?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t038]
related: [c24-t037, c24-t058]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is Get Metadata?**

## Short Interview Definition

Get Metadata returns information about a file, folder or table, such as existence, child items, size, last modified and structure.

## Technical Definition

Field list options include `exists`, `itemName`, `itemType`, `size`, `lastModified`, `childItems`, `structure`, `columnCount`, `contentMD5`. `childItems` lists one folder level (not recursive). Works with file stores and some databases.

## Detailed Explanation

Common patterns: check file exists before load; list files and loop; compare lastModified for incremental loads.

## Simple Explanation

Checking the label on a box without opening it.

## Why It Matters

File-based ingestion relies on it.

## How It Works Internally

1. Choose dataset (folder or file).
2. Select field list.
3. Run and read output.
4. Use in If or ForEach.

## Visual Explanation

```mermaid
flowchart LR
  G["Get Metadata: exists, childItems"] --> I{"exists?"}
  I -->|"true"| F["ForEach file -> Copy"]
  I -->|"false"| W["Wait / alert"]
```

## Real-World Example

A vendor folder is listed, `.csv` files filtered, then each copied.

## Platform Syntax Reference

```json
"fieldList": [ "exists", "childItems", "lastModified" ]
"@activity('GetFiles').output.childItems"
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Expecting recursive childItems.
- Missing 'exists' causes failure when file is absent.

## Troubleshooting

Activity fails when file missing → add 'exists' to the field list so it returns false instead of failing.

## Interview Questions

### Q: What does Get Metadata return?
> level: Basic | type: Definition

Properties like exists, childItems, size, lastModified, structure.

### Q: Is childItems recursive?
> level: Intermediate | type: Definition

No, one level only.

### Q: How do you check a file exists?
> level: Basic | type: Scenario-based

Get Metadata with exists field, then If Condition.

## Check Your Understanding

<details>
<summary>Which field lists files in a folder?</summary>

**Answer:** childItems.

</details>

## Practice

1. List a folder, filter .csv, count them.

## Summary

- File/folder properties.
- childItems one level.
- Use exists to avoid failure.
