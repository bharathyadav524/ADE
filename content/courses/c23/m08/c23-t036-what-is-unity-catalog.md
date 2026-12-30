---
id: c23-t036
title: "What is Unity Catalog?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, what-is-unity-catalog]
objectives:
  - "Answer 'What is Unity Catalog?' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t035]
related: [c23-t037, c23-t038, c23-t039]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**What is Unity Catalog?**

## Short Interview Definition

Unity Catalog is Databricks' unified governance layer for data and AI assets. It provides one place to manage access control, auditing, lineage and discovery for tables, views, volumes, models and functions across workspaces.

## Technical Definition

Unity Catalog uses a **metastore** (one per region per account) attached to workspaces. Objects follow `catalog.schema.object`. It manages **managed** and **external** tables, **volumes** for files, **storage credentials** and **external locations** for cloud storage access, ML models and functions. Permissions are ANSI SQL `GRANT`/`REVOKE` on securables, inherited down the hierarchy, with fine-grained row filters and column masks. It records audit logs and automatic column-level lineage, and has an open-source version (Unity Catalog OSS). Microsoft Fabric and other platforms have their own catalogs (OneLake catalog, Purview).

## Detailed Explanation

Before Unity Catalog, each Databricks workspace had its own Hive metastore and table ACLs, and storage access was often done with shared keys, which was hard to audit.

Unity Catalog centralizes this:
- **One metastore** shared by many workspaces in a region.
- **Identity-based access** (users, groups, service principals from Entra ID).
- **Storage access** through storage credentials (for example an Azure managed identity) and external locations, not keys in notebooks.
- **Lineage and audit** captured automatically.
- **Discovery** with comments, tags and search.

**Practical situation:** A company has dev, test and prod workspaces attached to one Unity Catalog metastore in Central India. Data engineers have `MODIFY` on `prod.silver_*` schemas; analysts have `SELECT` on `prod.gold_*` only.

## Simple Explanation

Unity Catalog is like a building security desk with one register for every floor: it knows who may enter which room, records every visit and shows how items moved between rooms.

## Why It Matters

Governance is required in every enterprise lakehouse. Unity Catalog questions are now standard in Databricks interviews.

## How It Works Internally

1. Account admin creates a metastore for the region and attaches workspaces.
2. Admins create storage credentials and external locations for cloud storage.
3. Data teams create catalogs, schemas, tables, volumes.
4. Owners grant privileges to groups.
5. Every query is checked against permissions; access and lineage are logged.

## Visual Explanation

This diagram shows how **What is Unity Catalog?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  MS["Metastore (per region)"] --> C1["Catalog: prod"]
  MS --> C2["Catalog: dev"]
  C1 --> S1["Schema: sales"]
  S1 --> T1["Table: orders"]
  S1 --> V1["View / Volume / Function"]
  G["GRANT SELECT ON prod.sales.orders TO analysts"] -.-> T1
```

## Comparison Table

|  | Hive metastore (legacy) | Unity Catalog |
| --- | --- | --- |
| Scope | Per workspace | Shared across workspaces |
| Namespace | schema.table | catalog.schema.table |
| Storage access | Keys / mounts | Storage credentials + external locations |
| Lineage | No | Automatic, column-level |
| Fine-grained security | Limited | Row filters, column masks |

## Real-World Example

During an audit, a bank exported Unity Catalog audit logs showing every user who read the `gold_risk.customer_exposure` table in the last quarter, which satisfied the regulator without custom logging.

## Platform Syntax Reference

```sql
CREATE CATALOG IF NOT EXISTS prod;
CREATE SCHEMA IF NOT EXISTS prod.silver_sales COMMENT 'Cleaned sales data';
CREATE EXTERNAL LOCATION landing_loc
  URL 'abfss://landing@contosolake.dfs.core.windows.net/'
  WITH (STORAGE CREDENTIAL contoso_mi);
GRANT USE CATALOG ON CATALOG prod TO `analysts`;
GRANT USE SCHEMA, SELECT ON SCHEMA prod.gold_sales TO `analysts`;
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Using storage account keys or mounts in notebooks instead of external locations.
- Granting permissions to individual users instead of groups.
- Creating one metastore per workspace in the same region (not supported; one per region).

## Troubleshooting

'PERMISSION_DENIED' errors: check the user has USE CATALOG, USE SCHEMA and SELECT (all three are needed). For storage errors on external tables, check the external location covers the path and the storage credential's managed identity has a Storage Blob Data role on the account.

## Interview Questions

### Q: What is Unity Catalog?
> level: Basic | type: Definition

Databricks' centralized governance layer for data and AI: access control, audit, lineage and discovery across workspaces.

### Q: What is a metastore in Unity Catalog?
> level: Intermediate | type: Definition

The top-level container of metadata and permissions, one per region, attached to workspaces.

### Q: How does Unity Catalog access ADLS securely?
> level: Intermediate | type: Scenario-based

Through storage credentials (for example an Azure managed identity) and external locations, without exposing keys to users.

### Q: Unity Catalog vs Hive metastore?
> level: Advanced | type: Comparison

UC is account-level and shared, uses three-level names, central grants, lineage, audit and fine-grained security; Hive metastore is per workspace and limited.

## Check Your Understanding

<details>
<summary>Which three privileges does an analyst need to query prod.gold_sales.revenue?</summary>

**Answer:** USE CATALOG on prod, USE SCHEMA on gold_sales, SELECT on the table (or schema).

</details>

## Practice

1. Draw your metastore, catalogs and schemas.
2. Write GRANT statements for engineers and analysts.
3. Explain storage credential vs external location.

## Summary

- Unity Catalog = central governance for data and AI on Databricks.
- Metastore → catalog → schema → objects.
- Identity-based grants, secure storage access, audit and lineage.
