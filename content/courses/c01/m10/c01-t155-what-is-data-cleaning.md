---
id: c01-t155
title: "What is Data Cleaning?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data-engineering, data-quality, cleaning]
objectives:
  - "Define data cleaning."
  - "Apply standard cleaning steps."
  - "Keep cleaning auditable."
prerequisites: [c01-t154]
related: [c01-t156]
glossary:
  - term: "Data cleaning"
    definition: "Detecting and correcting or removing inaccurate, inconsistent, duplicate or incomplete data."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Data Cleaning?**

## Technical Definition

**Data cleaning** (cleansing) is the process of **detecting and fixing or removing errors and inconsistencies** in data to improve its quality: **trimming spaces, standardizing formats and case, fixing data types, handling missing values, removing duplicates, correcting invalid values and outliers**, and standardizing reference values (e.g. "Hyd", "HYDERABAD" → "Hyderabad").

## Simple Explanation

Before cooking you wash vegetables, remove bad pieces and cut them evenly. Data cleaning does the same before analysis.

## Why It Matters

Dirty data produces wrong dashboards and broken ML models. Cleaning rules belong in the silver layer of a lakehouse, applied consistently and logged so you can explain every change.

## How It Works Internally

1. Profile the data to find issues.
2. Standardize text: trim, case, mappings for known variants.
3. Convert types (dates, numbers) safely; invalid values → null + flag.
4. Handle missing values: default, impute or leave null — per business rule.
5. Deduplicate by key, keeping the latest record.
6. Record counts of changes for audit.

## Visual Explanation

![Cleaning before validation](images/courses/c01/cleaning-validation.svg "Cleaning before validation")

## Practical Implementation

Try it yourself:

```python
raw = [
    {"id": "1", "city": " hyderabad ", "phone": "98765-43210", "amount": "500"},
    {"id": "2", "city": "HYD",         "phone": "",            "amount": "N/A"},
    {"id": "1", "city": "Hyderabad",   "phone": "9876543210",  "amount": "500"},
    {"id": "3", "city": "pune",        "phone": "+91 91234 56789", "amount": "1,250"},
]
CITY_MAP = {"hyd": "Hyderabad", "hyderabad": "Hyderabad", "pune": "Pune"}

def clean(r):
    digits = "".join(ch for ch in r["phone"] if ch.isdigit())[-10:]
    amt = r["amount"].replace(",", "")
    return {"id": int(r["id"]),
            "city": CITY_MAP.get(r["city"].strip().lower(), r["city"].strip().title()),
            "phone": digits or None,
            "amount": float(amt) if amt.replace(".", "").isdigit() else None}

cleaned = {}
for r in map(clean, raw):
    cleaned[r["id"]] = r                      # dedupe: keep last version per id
for r in cleaned.values():
    print(r)
print("Input rows:", len(raw), "| after dedupe:", len(cleaned))
```

## Expected Output

```output
{'id': 1, 'city': 'Hyderabad', 'phone': '9876543210', 'amount': 500.0}
{'id': 2, 'city': 'Hyderabad', 'phone': None, 'amount': None}
{'id': 3, 'city': 'Pune', 'phone': '9123456789', 'amount': 1250.0}
Input rows: 4 | after dedupe: 3
```

## Comparisons

| Data cleaning | Data validation |
|---|---|
| Changes/fixes data | Checks data against rules |
| Trim, standardize, dedupe, impute | Not null, range, format, uniqueness |
| Output: improved data | Output: pass/fail, quarantine |

## Common Mistakes

- Silently deleting rows instead of flagging/quarantining them.
- Imputing values without business agreement.
- Cleaning in each report instead of once in the pipeline.

## Interview Questions

### Q: What is data cleaning?
> level: Basic | type: Definition | exp: Fresher

Detecting and correcting or removing inaccurate, inconsistent, duplicate or incomplete data — trimming, standardizing, fixing types, handling nulls and deduplicating.

### Q: How do you handle missing values?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Depends on meaning and use: leave null and flag, use a business default, impute (mean/median/previous value) for analytics/ML, or reject the record if mandatory. Document the rule and count affected rows.

### Q: How do you deduplicate records in Spark keeping the latest?
> level: Intermediate | type: Coding | exp: 1–2 years

Use a window: `row_number().over(Window.partitionBy("id").orderBy(col("updated_at").desc()))` and keep rows where it equals 1. `dropDuplicates(["id"])` keeps an arbitrary row, so it is not reliable for "latest".

## Practice

1. Add a rule that negative amounts become None and are counted.
2. Write CITY_MAP entries for "Bengaluru"/"Bangalore".

## Summary

- Cleaning = **fix and standardize data**.
- Trim, map, cast, handle nulls, dedupe.
- Log and quarantine — do not silently drop.
