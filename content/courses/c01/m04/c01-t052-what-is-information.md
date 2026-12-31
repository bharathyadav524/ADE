---
id: c01-t052
title: "What is Information?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data, information, analytics]
objectives:
  - "Distinguish data and information."
  - "Explain the DIKW idea."
  - "Turn data into information with code."
prerequisites: [c01-t051]
related: [c01-t053]
glossary:
  - term: "Information"
    definition: "Data that has been organized, processed and given context so it is meaningful and useful for a decision."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Information?**

## Technical Definition

**Information** is **data that has been processed, organized and given context** so that it answers a question and supports a decision. The DIKW model describes the progression **Data → Information → Knowledge → Wisdom**.

## Simple Explanation

Data: "500, 250 for HYD; 300 for PUN". Information: "Hyderabad sold ₹750, the highest of all cities this week". The second one helps a manager act.

## Why It Matters

The whole purpose of a data platform — pipelines, warehouses, dashboards — is to turn raw data into reliable information. Interviewers ask this to check that you think about **business value**, not just moving files.

## How It Works Internally

1. **Collect** raw data from sources.
2. **Clean** it: fix types, remove duplicates, handle nulls.
3. **Integrate**: join with reference data (city names, product categories).
4. **Aggregate** and **compare**: totals, trends, top-N.
5. **Present** with context (time period, units, targets) in a report or dashboard.

## Visual Explanation

![Processing and context turn data into information](images/courses/c01/data-to-information.svg "Processing and context turn data into information")

## Practical Implementation

Try it yourself:

```python
orders = [("HYD", 500), ("PUN", 300), ("HYD", 250), ("CHE", 150)]

totals = {}
for city, amt in orders:
    totals[city] = totals.get(city, 0) + amt

top_city = max(totals, key=totals.get)
share = totals[top_city] / sum(totals.values()) * 100
print("Data rows:", len(orders))
print("Information:", f"{top_city} leads with Rs.{totals[top_city]} ({share:.0f}% of sales)")
```

## Expected Output

```output
Data rows: 4
Information: HYD leads with Rs.750 (62% of sales)
```

## Comparisons

| Data | Information |
|---|---|
| Raw, unprocessed | Processed, organized |
| No context | Has context and meaning |
| `500, HYD` | "Hyderabad sales up 20% this week" |
| Input | Output used for decisions |

## Common Mistakes

- Reporting numbers without context (period, unit, comparison).
- Aggregating dirty data — wrong information looks trustworthy on a dashboard.
- Confusing more data with more information.

## Interview Questions

### Q: What is the difference between data and information?
> level: Basic | type: Comparison | exp: Fresher

Data is raw facts without context. Information is data processed and organized with context so it is meaningful and useful for decisions.

### Q: What is the DIKW pyramid?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Data (raw facts) → Information (processed data with context) → Knowledge (patterns and understanding from information) → Wisdom (applying knowledge to make good decisions).

### Q: How does a data engineer help turn data into information?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

By building reliable pipelines that ingest, clean, validate, model and aggregate data into trusted tables (e.g., a star schema in a warehouse) that analysts and BI dashboards use.

## Practice

1. Add a calculation of average order value per city.
2. Write one sentence of "information" from your own monthly expenses.

## Summary

- Information = **data + processing + context**.
- DIKW: Data → Information → Knowledge → Wisdom.
- Pipelines exist to deliver trusted information.
