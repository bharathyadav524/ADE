---
id: c01-t156
title: "What is Data Validation?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data-engineering, data-quality, validation]
objectives:
  - "Define data validation and rule types."
  - "Implement rule checks with quarantine."
  - "Know data-quality tools."
prerequisites: [c01-t155]
related: [c01-t157]
glossary:
  - term: "Data validation"
    definition: "Checking that data meets defined rules for completeness, validity, uniqueness, consistency and timeliness."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Data Validation?**

## Technical Definition

**Data validation** is **checking data against defined rules** before it is used or published. Rule types cover data-quality dimensions: **completeness** (not null), **validity** (type, format, range, allowed values), **uniqueness** (keys), **consistency/referential integrity** (foreign keys exist, totals match), **accuracy** (matches source) and **timeliness** (fresh enough). Failing records are **rejected or quarantined**, and severe failures stop the pipeline. Tools: Great Expectations, Delta Live Tables expectations, dbt tests, Soda.

## Simple Explanation

Validation is the quality inspector at the factory gate: every item is checked against a checklist, and faulty items are put aside with a note.

## Why It Matters

Validation protects downstream users from bad data and catches upstream changes early. Interviewers ask "how do you ensure data quality?" — the answer is automated validation rules with quarantine, alerting and metrics.

## How It Works Internally

1. Define rules with owners and severity (warn vs fail).
2. Run row-level checks (not null, format, range).
3. Run dataset-level checks (row count vs source, uniqueness, totals).
4. Route failures to a quarantine table with the reason.
5. Publish metrics and alert; stop the pipeline on critical failures.

## Visual Explanation

![Validation splits good and bad rows](images/courses/c01/cleaning-validation.svg "Validation splits good and bad rows")

## Practical Implementation

Try it yourself:

```python
import re

rows = [
    {"id": 1, "email": "asha@ade.in", "amount": 500,  "city": "Hyderabad"},
    {"id": 2, "email": "ravi@",       "amount": 300,  "city": "Pune"},
    {"id": 3, "email": "kiran@ade.in", "amount": -50, "city": "Chennai"},
    {"id": 3, "email": "dup@ade.in",  "amount": 100,  "city": None},
]
rules = {
    "email_format":  lambda r: bool(re.fullmatch(r"[^@\s]+@[^@\s]+\.[a-z]+", r["email"])),
    "amount_positive": lambda r: r["amount"] > 0,
    "city_not_null": lambda r: r["city"] is not None,
}
seen, valid, quarantine = set(), [], []
for r in rows:
    failed = [name for name, check in rules.items() if not check(r)]
    if r["id"] in seen: failed.append("duplicate_id")
    seen.add(r["id"])
    (quarantine if failed else valid).append((r["id"], failed))
print("Valid:", [v[0] for v in valid])
for rid, reasons in quarantine:
    print("Quarantine id", rid, "->", reasons)
print(f"Pass rate: {len(valid) / len(rows):.0%}")
```

## Expected Output

```output
Valid: [1]
Quarantine id 2 -> ['email_format']
Quarantine id 3 -> ['amount_positive']
Quarantine id 3 -> ['city_not_null', 'duplicate_id']
Pass rate: 25%
```

## Comparisons

| Dimension | Example rule |
|---|---|
| Completeness | `customer_id IS NOT NULL` |
| Validity | email matches pattern; amount > 0 |
| Uniqueness | one row per `order_id` |
| Consistency | every `customer_id` exists in customers |
| Timeliness | data loaded before 7 AM |

## Common Mistakes

- Validating only schema, not content.
- Failing the whole load for one bad row when quarantine would do (or the reverse for critical issues).
- No trend metrics — slow quality decline goes unnoticed.

## Interview Questions

### Q: What is data validation?
> level: Basic | type: Definition | exp: Fresher

Checking data against defined rules — completeness, validity, uniqueness, consistency, timeliness — and handling records that fail.

### Q: How do you ensure data quality in a pipeline?
> level: Intermediate | type: Production engineering | exp: 1–2 years

Define rules with business owners; implement automated checks at ingestion and transformation (Great Expectations, DLT expectations, dbt tests); quarantine bad rows with reasons; reconcile counts/totals with sources; publish quality metrics and alert on thresholds.

### Q: What is the difference between data validation and data cleaning?
> level: Basic | type: Comparison | exp: Fresher

Cleaning changes data to fix or standardize it; validation checks data against rules and decides whether it passes, warns, or is quarantined.

## Practice

1. Add a rule that city must be in an allowed list.
2. Calculate pass rate per rule instead of overall.

## Summary

- Validation = **check data against rules**.
- Quality dimensions guide the rules.
- Quarantine + metrics + alerts.
