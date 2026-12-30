---
id: c24-t009
title: "What is a linked service?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-a-linked-service]
objectives:
  - "'What is a linked service?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t008]
related: [c24-t008, c24-t028, c24-t082]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is a linked service?**

## Short Interview Definition

A linked service is a connection definition: it tells ADF how to connect to a data store or compute service, including endpoint, authentication and which integration runtime to use.

## Technical Definition

A linked service JSON has `type` (AzureSqlDatabase, AzureBlobFS, SqlServer, RestService, AzureDatabricks, AzureKeyVault ...), `typeProperties` (connection string/URL, auth type) and `connectVia` (IR reference). Secrets should come from Azure Key Vault secret references or managed identity, not inline. Linked services can be parameterized for multi-database scenarios.

## Detailed Explanation

Authentication options (common):
- **Managed identity** (best for Azure services such as ADLS, Azure SQL, Key Vault).
- **Service principal** (cross-tenant or where MI not possible).
- **SQL auth / key** stored in Key Vault.

The `connectVia` setting decides whether the connection runs from Azure IR or a self-hosted IR.

**Practical situation:** `ls_sql_onprem` connects to SQL Server via `shir-hyd-01`, with password from Key Vault secret `sql-onprem-pwd`.

## Simple Explanation

A linked service is like a saved Wi-Fi network in your phone: name, password and how to join. Datasets then use that connection.

## Why It Matters

Security and connectivity questions almost always involve linked services.

## How It Works Internally

1. Manage → Linked services → New.
2. Choose the connector type.
3. Choose IR in 'Connect via integration runtime'.
4. Choose authentication (MI, Key Vault secret).
5. Test connection and save.

## Visual Explanation

Concept map for **What is a linked service?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Core Components"] --> T(["What is a linked service?"])
  T --> D["What it is<br/>A linked service JSON has type<br/>(AzureSqlDatabase, AzureBlobFS,<br/>SqlServer, RestService,<br/>AzureDatabricks, AzureKeyVault ..."]
  T --> W["Why it matters<br/>Security and connectivity<br/>questions almost always involve<br/>linked services."]
  D --> E["Real example<br/>After a security review, a company<br/>moved all storage linked services<br/>from account keys to managed<br/>identity ..."]
  D --> M["Watch out<br/>Storing passwords directly in<br/>linked services."]
```

## Comparison Table

| Auth method | Use when |
| --- | --- |
| Managed identity | Azure services in same tenant |
| Service principal | Cross-tenant or special cases |
| Key Vault secret | Passwords/keys you must use |

## Real-World Example

After a security review, a company moved all storage linked services from account keys to managed identity and removed keys from every pipeline.

## Platform Syntax Reference

```json
{
  "name": "ls_sql_onprem",
  "properties": {
    "type": "SqlServer",
    "connectVia": { "referenceName": "shir-hyd-01", "type": "IntegrationRuntimeReference" },
    "typeProperties": {
      "connectionString": "Data Source=sql01;Initial Catalog=Sales;User ID=adf_reader;",
      "password": { "type": "AzureKeyVaultSecret",
                    "store": { "referenceName": "ls_keyvault", "type": "LinkedServiceReference" },
                    "secretName": "sql-onprem-pwd" } }
  }
}
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Storing passwords directly in linked services.
- Choosing Azure IR for an on-prem source.
- Forgetting to grant the managed identity access on the target resource.

## Troubleshooting

'Login failed' or 403 errors: check auth type, Key Vault access policy/RBAC for the factory identity, and RBAC roles (for example Storage Blob Data Contributor) for the managed identity.

## Interview Questions

### Q: What is a linked service?
> level: Basic | type: Definition

A connection definition to a data store or compute service: endpoint, auth and the IR used.

### Q: How do you avoid secrets in linked services?
> level: Intermediate | type: Scenario-based

Use managed identity or Key Vault secret references.

### Q: What does connectVia do?
> level: Intermediate | type: Definition

It specifies which integration runtime performs the connection.

## Check Your Understanding

<details>
<summary>Which linked service setting decides whether ADF uses a self-hosted IR?</summary>

**Answer:** connectVia (Connect via integration runtime).

</details>

## Practice

1. Create an ADLS linked service with managed identity.
2. Create a Key Vault linked service and use a secret in a SQL linked service.

## Summary

- Linked service = connection + auth + IR.
- Prefer managed identity and Key Vault.
- connectVia selects the IR.
