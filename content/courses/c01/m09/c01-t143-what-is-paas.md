---
id: c01-t143
title: "What is PaaS?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [cloud, paas]
objectives:
  - "Define PaaS."
  - "Compare PaaS with IaaS."
  - "Name PaaS services in data platforms."
prerequisites: [c01-t142]
related: [c01-t144]
glossary:
  - term: "PaaS"
    definition: "Platform as a Service: a managed platform where you deploy code or data while the provider manages OS, runtime and infrastructure."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is PaaS?**

## Technical Definition

**PaaS (Platform as a Service)** provides a **managed platform** — runtime, middleware, database engine, scaling, patching, high availability — on which you **deploy your applications or data**, without managing servers or operating systems. You manage your **code, data, configuration and access**. Examples: Azure App Service, Azure SQL Database, Azure Functions (serverless), Azure Data Factory, Azure Databricks (managed Spark), Cosmos DB.

## Simple Explanation

PaaS is a furnished service apartment: furniture, cleaning and maintenance are included; you just bring your clothes (code and data) and live there.

## Why It Matters

Most of a modern Azure data platform is PaaS: ADF, Databricks, Synapse, Azure SQL, Event Hubs, Key Vault. It lets small teams run reliable platforms without OS administration, focusing on pipelines and models.

## How It Works Internally

1. You create the service and configure its tier/scale.
2. You deploy code or data (pipelines, SQL schemas, app packages).
3. The provider patches, backs up, monitors the platform and handles failover.
4. Scaling is a setting or automatic.
5. You pay per tier, compute unit (vCore, DTU, DBU) or execution.

## Visual Explanation

![What you manage in PaaS](images/courses/c01/iaas-paas-saas.svg "What you manage in PaaS")

## Practical Implementation

Try it yourself:

```python
tasks = ["OS patching", "Database engine upgrades", "Backups", "High availability",
         "Schema design", "Query tuning", "Access control", "Data quality"]
provider_handles = {"OS patching", "Database engine upgrades", "Backups", "High availability"}

for t in tasks:
    owner = "Azure (PaaS)" if t in provider_handles else "You"
    print(f"{t:26} -> {owner}")
```

## Expected Output

```output
OS patching                -> Azure (PaaS)
Database engine upgrades   -> Azure (PaaS)
Backups                    -> Azure (PaaS)
High availability          -> Azure (PaaS)
Schema design              -> You
Query tuning               -> You
Access control             -> You
Data quality               -> You
```

For Azure SQL Database, Azure handles the platform tasks (backups are automatic with configurable retention); you still own design, performance tuning, security and data quality.

## Comparisons

| IaaS (SQL Server on VM) | PaaS (Azure SQL Database) |
|---|---|
| You patch OS and SQL | Automatic patching |
| You configure backups/HA | Built-in backups and HA |
| Full instance features | Most features, some limits |
| More control | Less effort |

## Common Mistakes

- Expecting OS-level access in PaaS (you cannot RDP into Azure SQL Database).
- Ignoring service limits and tiers (DTU/vCore, concurrency).
- Assuming PaaS removes your security responsibilities.

## Interview Questions

### Q: What is PaaS?
> level: Basic | type: Definition | exp: Fresher

Platform as a Service: a managed platform for deploying applications or data where the provider manages infrastructure, OS, runtime, patching and scaling. Examples: Azure SQL Database, App Service, Databricks.

### Q: What is the difference between IaaS and PaaS?
> level: Basic | type: Comparison | exp: Fresher

In IaaS you get VMs and manage OS and software. In PaaS the provider manages the OS and runtime; you only deploy code/data and configure the service.

### Q: Why do data teams prefer PaaS services?
> level: Intermediate | type: Architecture | exp: 1–2 years

Less operational overhead, built-in scaling, HA and backups, faster delivery, integrated security (managed identity, private endpoints) and consumption-based pricing, letting teams focus on data products.

## Practice

1. Classify ADF, Azure VM, Microsoft 365 and Databricks as IaaS/PaaS/SaaS.
2. Find the automatic backup retention for Azure SQL Database.

## Summary

- PaaS = **managed platform; you bring code/data**.
- Less control, much less effort.
- Most Azure data services are PaaS.
