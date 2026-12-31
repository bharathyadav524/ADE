---
id: c01-t121
title: "What is Software Development?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [software-engineering, development]
objectives:
  - "Define software development."
  - "Describe roles and activities."
  - "Apply engineering practices to data work."
prerequisites: [c01-t120]
related: [c01-t122]
glossary:
  - term: "Software development"
    definition: "The process of designing, building, testing, deploying and maintaining software to meet requirements."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Software Development?**

## Technical Definition

**Software development** is the end-to-end process of **understanding requirements, designing, writing, testing, deploying and maintaining software** so that it solves a real problem reliably. It is a team activity involving roles such as product owners, developers, testers, DevOps/platform engineers and users, and it follows a lifecycle (SDLC) and practices like version control, code review, automated testing and CI/CD.

## Simple Explanation

Building software is like constructing a house: understand what the family needs, draw plans, build, inspect, hand over the keys, and keep repairing and improving it.

## Why It Matters

Modern data engineering *is* software engineering: pipelines are code in Git, reviewed through pull requests, tested, deployed by CI/CD and monitored. Interviewers expect data engineers to know these practices, not just SQL.

## How It Works Internally

1. Gather requirements and acceptance criteria.
2. Design the solution (architecture, data model, interfaces).
3. Implement in small, reviewed changes in version control.
4. Test automatically (unit, integration) and with users.
5. Deploy through pipelines to environments (dev → test → prod).
6. Monitor, fix bugs and add improvements.

## Visual Explanation

![Activities of software development](images/courses/c01/sdlc-phases.svg "Activities of software development")

## Practical Implementation

Try it yourself:

```python
requirement = "Load daily sales CSV; reject rows with negative amount; report totals by city"

def transform(rows):
    good = [r for r in rows if r["amount"] >= 0]
    rejected = len(rows) - len(good)
    totals = {}
    for r in good:
        totals[r["city"]] = totals.get(r["city"], 0) + r["amount"]
    return totals, rejected

# acceptance test written from the requirement
rows = [{"city": "HYD", "amount": 100}, {"city": "HYD", "amount": -5}, {"city": "PUN", "amount": 40}]
totals, rejected = transform(rows)
assert totals == {"HYD": 100, "PUN": 40} and rejected == 1
print("Requirement met:", totals, "| rejected:", rejected)
```

## Expected Output

```output
Requirement met: {'HYD': 100, 'PUN': 40} | rejected: 1
```

## Comparisons

| Ad-hoc scripting | Software engineering |
|---|---|
| Code on one laptop | Code in Git with reviews |
| Manual runs | Scheduled, automated, monitored |
| No tests | Automated tests |
| Copy-paste to prod | CI/CD deployments |

## Common Mistakes

- Coding before the requirement and acceptance criteria are clear.
- No tests or reviews for "just a pipeline".
- Manual changes in production.

## Interview Questions

### Q: What is software development?
> level: Basic | type: Definition | exp: Fresher

The process of designing, building, testing, deploying and maintaining software to meet user requirements, usually following an SDLC with practices like version control and CI/CD.

### Q: Which software engineering practices apply to data engineering?
> level: Intermediate | type: Production engineering | exp: 1–2 years

Version control, code review, modular code, automated unit/integration and data-quality tests, environment separation, CI/CD deployment, infrastructure as code, logging and monitoring.

### Q: What is technical debt?
> level: Intermediate | type: Conceptual | exp: 1–2 years

The future cost of shortcuts taken now — hard-coded values, missing tests, duplicated code. It slows future changes and increases bugs; teams repay it by refactoring.

## Practice

1. Write acceptance criteria for a "daily quote" feature.
2. List the roles involved in your current team's releases.

## Summary

- Development = **requirements → design → build → test → deploy → maintain**.
- A team activity with practices.
- Data pipelines deserve the same rigour.
