---
id: c23-t038
title: "Access control"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, access-control]
objectives:
  - "Answer 'Access control' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t037]
related: [c23-t036, c23-t037, c23-t039]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Access control**

## Short Interview Definition

Access control in the lakehouse decides who can do what on which data. In Unity Catalog it uses SQL `GRANT`/`REVOKE` on catalogs, schemas, tables and views for groups, plus row filters and column masks for fine-grained security.

## Technical Definition

Privileges include `USE CATALOG`, `USE SCHEMA`, `SELECT`, `MODIFY`, `CREATE TABLE`, `CREATE SCHEMA`, `READ VOLUME`, `WRITE VOLUME`, `EXECUTE`, `MANAGE` and `ALL PRIVILEGES`; object owners have full control. Privileges inherit down the hierarchy. Fine-grained controls: **row filters** (a SQL UDF attached to a table that returns a boolean per row, for example based on `is_account_group_member('india_sales')`) and **column masks** (a UDF that returns masked values for unauthorized users). Dynamic views are an older alternative. Attribute-based access control (ABAC) with tags is available on newer Databricks releases. Service principals run production jobs.

## Detailed Explanation

Principles:

1. **Least privilege:** give only what each role needs.
2. **Groups, not users:** manage membership in Entra ID; grant to groups.
3. **Separate duties:** engineers modify Silver, analysts read Gold, jobs run as service principals.
4. **Protect PII:** mask Aadhaar, phone and salary columns; filter rows by region or business unit.
5. **Review regularly:** use `SHOW GRANTS` and audit logs.

Example role matrix:

| Role | Bronze | Silver | Gold |
| --- | --- | --- | --- |
| Data engineers | MODIFY | MODIFY | MODIFY |
| Analysts | none | none | SELECT |
| Data scientists | none | SELECT | SELECT |
| Pipeline service principal | MODIFY | MODIFY | MODIFY |

**Practical situation:** Sales managers in India see only Indian rows in `gold_sales.fact_sales` through a row filter, and the `customer_phone` column is masked for everyone except the `pii_readers` group.

## Simple Explanation

Like a hospital: doctors see full patient records, reception sees names and appointment times only, and each ward sees only its own patients.

## Why It Matters

Security questions are common for senior roles. You must explain privileges, inheritance and row/column-level security.

## How It Works Internally

1. Define roles and map them to Entra ID groups.
2. Grant USE CATALOG / USE SCHEMA and object privileges to groups.
3. Create row filter and column mask functions for sensitive tables.
4. Attach them to tables with ALTER TABLE.
5. Audit with SHOW GRANTS and system audit tables.

## Visual Explanation

```mermaid
flowchart TB
  U["User query"] --> G{"Has USE CATALOG,<br/>USE SCHEMA, SELECT?"}
  G -->|"No"| X["PERMISSION_DENIED"]
  G -->|"Yes"| RF["Row filter<br/>region = user's region"]
  RF --> CM["Column mask<br/>phone -> XXXXXX1234"]
  CM --> R["Result rows"]
  U -.-> AL["Audit log"]
```

## Comparison Table

| Control | Granularity | Example |
| --- | --- | --- |
| GRANT SELECT | Catalog / schema / table | Analysts read gold_sales |
| Row filter | Rows | Only own region |
| Column mask | Column values | Mask phone numbers |
| Ownership | Object | Team owns schema |

## Real-World Example

A healthcare company applied column masks on diagnosis fields and row filters by hospital. The same Gold table now serves 30 hospitals without creating 30 copies.

## Python Syntax and Verified Output

```python
users = {"ravi": {"groups": {"india_sales"}}, "anna": {"groups": {"uk_sales", "pii_readers"}}}
rows = [{"region": "IN", "phone": "9876543210", "amt": 500},
        {"region": "UK", "phone": "7700900123", "amt": 300}]
REGION = {"india_sales": "IN", "uk_sales": "UK"}
def query(user):
    g = users[user]["groups"]
    allowed = {REGION[x] for x in g if x in REGION}
    out = []
    for r in rows:
        if r["region"] in allowed:                       # row filter
            phone = r["phone"] if "pii_readers" in g else "XXXXXX" + r["phone"][-4:]
            out.append({**r, "phone": phone})            # column mask
    return out
print("ravi:", query("ravi"))
print("anna:", query("anna"))
```

```text
ravi: [{'region': 'IN', 'phone': 'XXXXXX3210', 'amt': 500}]
anna: [{'region': 'UK', 'phone': '7700900123', 'amt': 300}]
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
GRANT USE CATALOG ON CATALOG prod TO `analysts`;
GRANT USE SCHEMA, SELECT ON SCHEMA prod.gold_sales TO `analysts`;

CREATE FUNCTION prod.gov.region_filter(region STRING) RETURN
  is_account_group_member('admins')
  OR (region = 'IN' AND is_account_group_member('india_sales'))
  OR (region = 'UK' AND is_account_group_member('uk_sales'));
ALTER TABLE prod.gold_sales.fact_sales SET ROW FILTER prod.gov.region_filter ON (region);

CREATE FUNCTION prod.gov.mask_phone(phone STRING) RETURN
  CASE WHEN is_account_group_member('pii_readers') THEN phone
       ELSE concat('XXXXXX', right(phone, 4)) END;
ALTER TABLE prod.gold_sales.fact_sales ALTER COLUMN customer_phone SET MASK prod.gov.mask_phone;

SHOW GRANTS ON SCHEMA prod.gold_sales;
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Granting ALL PRIVILEGES to analysts.
- Granting to individual users, making audits hard.
- Copying tables per region instead of using row filters.

## Troubleshooting

If a user sees no rows (not an error), a row filter is likely excluding them: check their group membership and the filter function. If PERMISSION_DENIED, check USE CATALOG, USE SCHEMA and SELECT at each level with SHOW GRANTS.

## Interview Questions

### Q: How do you grant read access to a schema in Unity Catalog?
> level: Basic | type: Scenario-based

GRANT USE CATALOG on the catalog, and USE SCHEMA plus SELECT on the schema, to a group.

### Q: What are row filters and column masks?
> level: Intermediate | type: Definition

Row filters are functions that decide which rows a user sees; column masks are functions that transform column values (for example masking PII) based on the user.

### Q: Why grant to groups instead of users?
> level: Intermediate | type: Scenario-based

Easier management and auditing; membership changes happen in the identity provider without changing grants.

### Q: How would you secure PII in a Gold table used by many teams?
> level: Advanced | type: Scenario-based

Column masks on PII columns, row filters by business unit, least-privilege grants to groups, and audit monitoring; avoid copying data per team.

## Check Your Understanding

<details>
<summary>A user gets results but no rows for India. Permission problem or row filter?</summary>

**Answer:** Likely a row filter excluding India for that user's groups.

</details>

## Practice

1. Build a role matrix for Bronze/Silver/Gold.
2. Create a row filter by region on a test table.
3. Mask a phone column for non-PII users.

## Summary

- Grant privileges to groups with least privilege.
- Row filters and column masks give fine-grained security.
- Audit with SHOW GRANTS and audit logs.
