---
id: c01-t109
title: "What is a Non-Relational Database?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [database, nosql]
objectives:
  - "Define non-relational databases."
  - "Describe the four NoSQL families."
  - "Model a document."
prerequisites: [c01-t108]
related: [c01-t110]
glossary:
  - term: "Non-relational database"
    definition: "A database (NoSQL) that stores data in models other than relational tables, such as documents, key-value, wide-column or graph."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Non-Relational Database?**

## Technical Definition

A **non-relational (NoSQL) database** stores data using models other than relational tables: **document** (JSON documents — MongoDB, Azure Cosmos DB), **key-value** (Redis, Azure Table Storage), **wide-column** (Cassandra, HBase) and **graph** (Neo4j). They typically offer **flexible schemas**, **horizontal scaling** through partitioning, and tunable or eventual consistency, trading some relational features (complex joins) for scale and speed on known access patterns.

## Simple Explanation

Instead of splitting an order into many tables, a document database stores the whole order — customer, items, address — as one JSON document you read in one go.

## Why It Matters

Apps generating data for pipelines often use Cosmos DB or MongoDB; caches use Redis; IoT uses wide-column stores. Data engineers extract from them (change feed in Cosmos DB), flatten nested documents, and choose partition keys wisely.

## How It Works Internally

1. Data is modelled around **queries** (access patterns), not normalization.
2. Each item has a key; a **partition key** decides which server/partition stores it.
3. Reads by key are very fast; cross-partition queries are expensive.
4. Replication across nodes/regions provides availability; consistency level is configurable.

## Visual Explanation

![NoSQL families](images/courses/c01/relational-vs-nosql.svg "NoSQL families")

## Practical Implementation

Try it yourself:

```python
import json

orders = {}   # a tiny document store: key -> JSON document
def put(doc): orders[doc["id"]] = json.dumps(doc)
def get(key): return json.loads(orders[key])

put({"id": "o101", "customer": {"name": "Asha", "city": "Hyderabad"},
     "items": [{"sku": "PEN", "qty": 2}, {"sku": "BOOK", "qty": 1}], "status": "paid"})
put({"id": "o102", "customer": {"name": "Ravi"}, "items": [], "coupon": "NEW10"})

doc = get("o101")
print("One read gives everything:", doc["customer"]["name"], len(doc["items"]), "items")
print("Flexible schema:", sorted(get("o102").keys()))
print("Query by non-key needs a scan:", [k for k, v in orders.items() if '"paid"' in v])
```

## Expected Output

```output
One read gives everything: Asha 2 items
Flexible schema: ['coupon', 'customer', 'id', 'items']
Query by non-key needs a scan: ['o101']
```

## Comparisons

| Family | Model | Example use |
|---|---|---|
| Document | JSON documents | Product catalog, user profiles |
| Key-value | key → value | Cache, sessions |
| Wide-column | row key + columns | IoT time series |
| Graph | nodes + edges | Fraud rings, recommendations |

## Common Mistakes

- Using NoSQL because it is trendy when data is highly relational.
- Poor partition key → hot partitions and high cost.
- Assuming no schema means no data modelling.

## Interview Questions

### Q: What is a non-relational database?
> level: Basic | type: Definition | exp: Fresher

A NoSQL database that stores data in non-tabular models — document, key-value, wide-column or graph — usually with flexible schemas and horizontal scaling.

### Q: When would you choose NoSQL over relational?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

When you need massive scale or low-latency key lookups, flexible or evolving schemas, global distribution, or the data is naturally documents/graphs, and complex joins and multi-row transactions are not central.

### Q: What is a partition key and why does it matter in Cosmos DB?
> level: Advanced | type: Architecture | exp: 3–4 years

It determines how items are distributed across physical partitions. A good key has high cardinality and even access, so throughput and storage spread evenly and common queries hit a single partition. A bad key creates hot partitions and expensive cross-partition queries.

## Practice

1. Model a student with courses as one JSON document.
2. List the queries a shopping cart service needs before choosing a key.

## Summary

- NoSQL = **document, key-value, wide-column, graph**.
- Model for access patterns; choose partition keys well.
- Trade joins/strict consistency for scale.
