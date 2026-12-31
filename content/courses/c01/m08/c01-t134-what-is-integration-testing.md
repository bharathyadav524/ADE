---
id: c01-t134
title: "What is Integration Testing?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [software-engineering, testing, integration-test]
objectives:
  - "Define integration testing."
  - "Design an integration test for a pipeline."
  - "Use test environments and test data."
prerequisites: [c01-t133]
related: [c01-t135]
glossary:
  - term: "Integration test"
    definition: "A test that checks that multiple components or systems work correctly together."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Integration Testing?**

## Technical Definition

**Integration testing** verifies that **multiple components work correctly together** — code with a real (or realistic) database, a pipeline with storage, a service with an API. It catches problems unit tests cannot: wrong connection settings, schema mismatches, serialization issues, permissions and incorrect assumptions about another system. It runs in a test environment, often using containers or a dedicated test database with known test data.

## Simple Explanation

Each car part passed its own test (unit tests). Integration testing checks that, once assembled, pressing the brake pedal actually stops the car.

## Why It Matters

For data pipelines, integration tests run an extract–transform–load on sample data in a test workspace and check row counts, schema, keys and business totals in the target. They are typically part of CI/CD before deploying to production.

## How It Works Internally

1. Prepare a test environment and **known input data**.
2. Run the components together (e.g., load file → transform → write table).
3. Assert on the **end result** in the real target (rows, schema, values).
4. Clean up test data so tests are repeatable.
5. Run automatically in CI/CD after unit tests pass.

## Visual Explanation

![Integration tests sit in the middle](images/courses/c01/testing-pyramid.svg "Integration tests sit in the middle")

## Practical Implementation

Try it yourself:

```python
import csv, sqlite3, io

def extract(fileobj):
    return list(csv.DictReader(fileobj))

def transform(rows):
    return [(r["id"], r["city"].strip().title(), float(r["amount"])) for r in rows if r["amount"]]

def load(conn, rows):
    conn.execute("CREATE TABLE IF NOT EXISTS sales (id TEXT PRIMARY KEY, city TEXT, amount REAL)")
    conn.executemany("INSERT OR REPLACE INTO sales VALUES (?, ?, ?)", rows)

def test_pipeline_end_to_end():
    source = io.StringIO("id,city,amount\n1, hyderabad ,500\n2,PUNE,300\n3,Chennai,\n")
    conn = sqlite3.connect(":memory:")                 # real DB engine, test instance
    load(conn, transform(extract(source)))
    assert conn.execute("SELECT COUNT(*) FROM sales").fetchone()[0] == 2
    assert conn.execute("SELECT city FROM sales WHERE id='1'").fetchone()[0] == "Hyderabad"
    assert conn.execute("SELECT SUM(amount) FROM sales").fetchone()[0] == 800
    load(conn, transform(extract(io.StringIO("id,city,amount\n1,Hyderabad,500\n"))))
    assert conn.execute("SELECT COUNT(*) FROM sales").fetchone()[0] == 2   # rerun is idempotent
    return "passed"

print("Integration test:", test_pipeline_end_to_end())
```

## Expected Output

```output
Integration test: passed
```

## Comparisons

| Unit | Integration | End-to-end / UAT |
|---|---|---|
| One function | Components together | Whole system as user sees it |
| Mocks | Real/test DB, storage | Production-like environment |
| Developers | Developers/CI | Testers / business users |

## Common Mistakes

- Running integration tests against production.
- Tests that depend on data that changes, making results random.
- Skipping idempotency/rerun checks.

## Interview Questions

### Q: What is integration testing?
> level: Basic | type: Definition | exp: Fresher

Testing that multiple components or systems work correctly together, such as code with a real database or a pipeline with its storage.

### Q: How would you integration-test an ADF/Databricks pipeline?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Deploy to a test environment, load known sample files into test storage, trigger the pipeline, then assert target row counts, schema, keys, rejected-row handling and totals; also rerun to confirm idempotency; clean up afterwards. Automate in CI/CD.

### Q: Why are integration tests slower and fewer than unit tests?
> level: Intermediate | type: Conceptual | exp: 1–2 years

They need real infrastructure, data setup and longer execution, and failures are harder to localize. So they cover key flows while fast unit tests cover detailed logic — the testing pyramid.

## Practice

1. Add an assertion that rejected rows go to a quarantine table.
2. List the test data cases you need for a customer pipeline.

## Summary

- Integration test = **components together**.
- Known test data, real target, assert outcomes.
- Run in test environments via CI/CD.
