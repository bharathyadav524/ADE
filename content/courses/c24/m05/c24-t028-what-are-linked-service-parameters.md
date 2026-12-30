---
id: c24-t028
title: "What are linked service parameters?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-are-linked-service-parameters]
objectives:
  - "'What are linked service parameters?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t027]
related: [c24-t009, c24-t027, c24-t089]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What are linked service parameters?**

## Short Interview Definition

Linked service parameters let one connection definition point to different servers, databases or URLs at runtime.

## Technical Definition

Defined in the linked service `parameters` and used with `@{linkedService().name}` in connection properties. Datasets pass values to them. Supported for many connectors; secrets should still come from Key Vault (secret name can be parameterized).

## Detailed Explanation

Useful when many databases share the same structure, e.g., one database per customer or per country.

**Practical situation:** `ls_azsql_generic` with `server` and `database` parameters loads 30 country databases.

## Simple Explanation

One phone contact card where you fill the number at call time.

## Why It Matters

Avoids dozens of near-identical linked services.

## How It Works Internally

1. Add parameters to the linked service.
2. Use @{linkedService().db} in connection string.
3. Add matching dataset parameters.
4. Pass values from pipeline/control table.

## Visual Explanation

```mermaid
flowchart LR
  CT["Control table: server, db"] --> P["Pipeline"]
  P --> D["Dataset params"]
  D --> L["ls_azsql_generic<br/>@{linkedService().db}"]
  L --> DB1[("db_india")]
  L --> DB2[("db_uk")]
```

## Real-World Example

A SaaS company loads 120 tenant databases with one linked service and one dataset.

## Platform Syntax Reference

```json
"typeProperties": {
  "connectionString": "Data Source=@{linkedService().server};Initial Catalog=@{linkedService().db};",
  "password": { "type": "AzureKeyVaultSecret", "store": { "referenceName": "ls_kv", "type": "LinkedServiceReference" },
                "secretName": "@{linkedService().secret}" } }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Test connection fails because parameters have no test values.
- Creating separate linked services per environment instead of using CI/CD parameters.

## Troubleshooting

Test connection with sample parameter values; check the resolved connection in run details.

## Interview Questions

### Q: What is a linked service parameter?
> level: Intermediate | type: Definition

A runtime value used in connection properties, read with linkedService().name.

### Q: When use them?
> level: Intermediate | type: Scenario-based

Many databases/servers with the same structure.

### Q: Linked service parameter vs environment parameter?
> level: Advanced | type: Comparison

Linked service parameters change per run; environment values are replaced at deployment via ARM parameters.

## Check Your Understanding

<details>
<summary>Which expression reads a linked service parameter?</summary>

**Answer:** @{linkedService().paramName}

</details>

## Practice

1. Parameterize database name and load two databases.

## Summary

- One connection, many targets.
- Pass values via datasets.
- Keep secrets in Key Vault.
