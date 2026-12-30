---
id: c23-t004
title: "Open table formats (Delta, Iceberg, Hudi)"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, open-table-formats-delta-iceberg-hudi]
objectives:
  - "Answer 'Open table formats (Delta, Iceberg, Hudi)' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t003]
related: [c23-t005, c23-t006, c23-t001]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Open table formats (Delta, Iceberg, Hudi)**

## Short Interview Definition

Open table formats are open specifications that turn a set of data files into a reliable table by tracking files, schema, partitions and versions in metadata. Delta Lake, Apache Iceberg and Apache Hudi are the three main formats.

## Technical Definition

Each format stores data in Parquet (or ORC/Avro) files and adds metadata. **Delta Lake** uses an ordered JSON transaction log with Parquet checkpoints in `_delta_log`. **Apache Iceberg** uses a metadata JSON file pointing to manifest lists and manifest files that list data files and statistics, and supports hidden partitioning and partition evolution. **Apache Hudi** uses a timeline of instants and offers Copy-on-Write and Merge-on-Read table types aimed at upserts and incremental pulls.

## Detailed Explanation

All three solve the same core problem: ACID tables on object storage. They differ in design priorities:

- **Delta Lake** (Linux Foundation project, created by Databricks): simple log design, very tight Spark and Databricks integration, features like Change Data Feed, deletion vectors and liquid clustering.
- **Apache Iceberg** (created at Netflix): engine-neutral design, hidden partitioning, partition evolution without rewriting data, wide support in Trino, Snowflake, Athena, Flink, Spark and Dremio.
- **Apache Hudi** (created at Uber): built for frequent upserts and incremental processing, with record-level indexes and Merge-on-Read tables.

Interoperability is improving: **Delta UniForm** can expose Delta tables with Iceberg metadata, and **Apache XTable** translates metadata between formats.

**Practical situation:** A company runs Databricks for engineering (Delta) and Snowflake for some BI. Using Delta UniForm, Snowflake reads the same table through Iceberg metadata without copying the data.

## Simple Explanation

All three are like different accounting registers for the same godown. Each register records which boxes are in stock. Delta writes entries line by line in a daybook, Iceberg keeps a register of registers (manifests), and Hudi keeps a timeline that is good at quick corrections.

## Why It Matters

Interviewers check whether you understand that Delta is one option among open formats, and whether you can explain trade-offs and interoperability.

## How It Works Internally

1. Writers add Parquet data files to storage.
2. The format records the new files, statistics and schema in its metadata (Delta log entry, Iceberg manifests, Hudi timeline instant).
3. An atomic metadata swap or put-if-absent commit makes the new version visible.
4. Readers load the latest metadata, get the list of files for one snapshot and use statistics to skip files.
5. Old snapshots stay readable until they are expired or vacuumed.

## Visual Explanation

```mermaid
flowchart TB
  subgraph D["Delta Lake"]
    D1["_delta_log JSON commits"] --> D2["Parquet checkpoints"] --> D3["Data files"]
  end
  subgraph I["Apache Iceberg"]
    I1["Catalog pointer"] --> I2["metadata.json"] --> I3["Manifest list"] --> I4["Manifest files"] --> I5["Data files"]
  end
  subgraph H["Apache Hudi"]
    H1["Timeline of instants"] --> H2["Base files + log files"]
  end
```

## Comparison Table

| Feature | Delta Lake | Apache Iceberg | Apache Hudi |
| --- | --- | --- | --- |
| Metadata | JSON log + Parquet checkpoints | metadata.json + manifest list + manifests | Timeline + base/log files |
| Strongest engine fit | Spark, Databricks, Fabric | Trino, Snowflake, Athena, Flink, Spark | Spark, Flink |
| Partition evolution | Liquid clustering instead | Yes, hidden partitioning | Limited |
| Upsert focus | MERGE, deletion vectors | MERGE, position/equality deletes | Record index, Merge-on-Read |
| Change feed | Change Data Feed | Incremental reads / changelog views | Incremental queries |
| Created by | Databricks | Netflix | Uber |

## Real-World Example

A media company standardized on Iceberg because analysts query with Trino and Snowflake, while a fintech on Azure chose Delta because Databricks, Fabric and Power BI Direct Lake work natively with Delta.

## Platform Syntax Reference

```sql
-- Delta table (Databricks / Spark with Delta)
CREATE TABLE sales_delta (id BIGINT, amount DECIMAL(10,2)) USING DELTA;

-- Iceberg table (Spark with an Iceberg catalog)
CREATE TABLE cat.db.sales_iceberg (id BIGINT, amount DECIMAL(10,2)) USING iceberg;

-- Enable UniForm so Iceberg clients can read a Delta table (Databricks)
ALTER TABLE sales_delta SET TBLPROPERTIES (
  'delta.enableIcebergCompatV2' = 'true',
  'delta.universalFormat.enabledFormats' = 'iceberg');
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Saying 'Delta is a database'. It is a storage format and protocol; engines do the compute.
- Choosing a format only by popularity without checking which engines your company uses.
- Mixing two formats on the same folder without an interoperability feature.

## Troubleshooting

If an external engine cannot read a Delta table, check the table's protocol versions (`DESCRIBE DETAIL` shows minReaderVersion and minWriterVersion). Newer features such as deletion vectors raise the reader version, and older clients will fail. Either upgrade the client, disable the feature, or expose the table through UniForm.

## Interview Questions

### Q: What is an open table format?
> level: Basic | type: Definition

An open specification that adds metadata (files, schema, partitions, versions) over data files so they behave as an ACID table readable by multiple engines.

### Q: Compare Delta Lake and Apache Iceberg.
> level: Intermediate | type: Comparison

Delta uses an ordered JSON log with checkpoints and is strongest with Spark/Databricks. Iceberg uses a tree of metadata (metadata file, manifest list, manifests), offers hidden partitioning and partition evolution, and is widely supported by many engines.

### Q: When would you pick Hudi?
> level: Advanced | type: Scenario-based

For workloads with very frequent record-level upserts and incremental pulls, especially when Merge-on-Read latency trade-offs are acceptable.

### Q: What is Delta UniForm?
> level: Advanced | type: Definition

A Delta feature that also writes Iceberg (and Hudi) metadata for a Delta table, so Iceberg clients can read it without copying data.

## Check Your Understanding

<details>
<summary>What do Delta, Iceberg and Hudi have in common?</summary>

**Answer:** They all store data in open files (usually Parquet) and add metadata that provides ACID transactions, schema and versioned snapshots.

</details>

## Practice

1. List the query engines used in your company and decide which format fits best.
2. Draw the Iceberg metadata tree from catalog pointer to data files.
3. Run `DESCRIBE DETAIL` on a Delta table and note its reader and writer versions.

## Summary

- Open table formats make data files behave like ACID tables.
- Delta = ordered log; Iceberg = metadata tree with partition evolution; Hudi = timeline built for upserts.
- UniForm and XTable improve interoperability between formats.
