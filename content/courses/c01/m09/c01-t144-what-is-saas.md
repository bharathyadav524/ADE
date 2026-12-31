---
id: c01-t144
title: "What is SaaS?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [cloud, saas]
objectives:
  - "Define SaaS."
  - "Know customer responsibilities in SaaS."
  - "Integrate SaaS data into pipelines."
prerequisites: [c01-t143]
related: [c01-t145]
glossary:
  - term: "SaaS"
    definition: "Software as a Service: complete applications delivered over the Internet on a subscription, fully run by the provider."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is SaaS?**

## Technical Definition

**SaaS (Software as a Service)** delivers **complete, ready-to-use applications** over the Internet, usually by **subscription**, where the provider runs everything — infrastructure, platform, application, updates. Users access it via browser or app. You manage **your data, users and access settings**. Examples: Microsoft 365, Salesforce, ServiceNow, Workday, Gmail, Power BI service.

## Simple Explanation

SaaS is eating at a restaurant: you do not cook, buy ingredients or wash dishes — you just use the service and pay the bill.

## Why It Matters

SaaS applications are major **data sources**: CRM (Salesforce), ITSM (ServiceNow), HR (Workday). Data engineers extract their data through APIs or connectors (ADF, Fabric) into the lake, handling API limits, incremental extraction and schema changes.

## How It Works Internally

1. Provider hosts one application for many tenants (multi-tenancy) with logical isolation.
2. Users sign in (often via SSO with Entra ID).
3. Features update automatically.
4. Data is accessed via UI, exports or APIs.
5. You configure users, permissions, retention and integrations.

## Visual Explanation

![What you manage in SaaS](images/courses/c01/iaas-paas-saas.svg "What you manage in SaaS")

## Practical Implementation

Try it yourself:

```python
saas_sources = [
    {"app": "Salesforce", "object": "Opportunity", "api_limit_per_day": 100000, "incremental": "SystemModstamp"},
    {"app": "ServiceNow", "object": "incident",    "api_limit_per_day": None,   "incremental": "sys_updated_on"},
]
for s in saas_sources:
    limit = f"{s['api_limit_per_day']:,} calls/day" if s["api_limit_per_day"] else "check instance limits"
    print(f"{s['app']:10} {s['object']:11} incremental on {s['incremental']:15} | {limit}")
```

## Expected Output

```output
Salesforce Opportunity incremental on SystemModstamp  | 100,000 calls/day
ServiceNow incident    incremental on sys_updated_on  | check instance limits
```

The incremental fields are the standard "last modified" columns these platforms expose; API limits are illustrative and depend on your licence.

## Comparisons

| SaaS | PaaS | IaaS |
|---|---|---|
| Use an application | Build on a platform | Build on infrastructure |
| Microsoft 365 | Azure SQL Database | Azure VM |
| Least control, least effort | Medium | Most control, most effort |

## Common Mistakes

- Assuming the SaaS vendor backs up your data the way you need — check retention and export options.
- Ignoring API limits when extracting.
- Not governing who has admin rights in SaaS tenants.

## Interview Questions

### Q: What is SaaS?
> level: Basic | type: Definition | exp: Fresher

Software as a Service: complete applications delivered over the Internet on subscription, fully managed by the provider. Examples: Microsoft 365, Salesforce.

### Q: What remains the customer's responsibility in SaaS?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Their data, user accounts and access, configuration (security settings, sharing), compliance use, and endpoints/devices used to access it.

### Q: How do you ingest data from a SaaS application?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Use the vendor's APIs or a built-in connector (ADF/Fabric), authenticate with OAuth/service accounts, extract incrementally using last-modified fields, respect API limits, land raw JSON/Parquet in the lake, and handle schema changes and deletes.

## Practice

1. List the SaaS apps your company uses.
2. Find the API documentation for one of them.

## Summary

- SaaS = **ready application on subscription**.
- Provider runs everything; you own data and access.
- SaaS apps are key data sources.
