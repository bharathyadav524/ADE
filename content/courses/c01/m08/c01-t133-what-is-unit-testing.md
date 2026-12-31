---
id: c01-t133
title: "What is Unit Testing?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [software-engineering, testing, unit-test]
objectives:
  - "Define unit testing."
  - "Write tests with pytest/unittest."
  - "Test data transformations."
prerequisites: [c01-t132]
related: [c01-t134]
glossary:
  - term: "Unit test"
    definition: "An automated test that checks a small, isolated piece of code, such as one function, against expected results."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Unit Testing?**

## Technical Definition

**Unit testing** is writing **automated tests for the smallest testable units of code** — usually individual functions or methods — **in isolation** from external systems (databases, APIs), checking that given inputs produce the expected outputs, including **edge cases**. Tests use frameworks such as **pytest** or **unittest** (Python), JUnit (Java), and run in seconds, typically in CI on every commit.

## Simple Explanation

Before assembling a car, you test each part alone: does the brake pad grip? Unit tests check each function alone so problems are caught early and cheaply.

## Why It Matters

Data transformations (clean phone numbers, compute tax, deduplicate) are ideal for unit tests. With PySpark you test functions on small DataFrames. Tests let you refactor safely and are expected in mature data teams and interviews.

## How It Works Internally

1. Write a test function with **Arrange–Act–Assert**: prepare input, call the code, assert the result.
2. Cover normal, edge (empty, null, zero) and error cases.
3. Replace external dependencies with **mocks/fakes**.
4. Run the test suite locally and in CI; failures block merges.

## Visual Explanation

![Unit tests form the base](images/courses/c01/testing-pyramid.svg "Unit tests form the base")

## Practical Implementation

Try it yourself:

```python
import unittest

def normalize_phone(raw):
    digits = "".join(ch for ch in str(raw) if ch.isdigit())
    if digits.startswith("91") and len(digits) == 12:
        digits = digits[2:]
    if len(digits) != 10:
        raise ValueError(f"invalid phone: {raw}")
    return "+91" + digits

class TestNormalizePhone(unittest.TestCase):
    def test_plain(self):        self.assertEqual(normalize_phone("9876543210"), "+919876543210")
    def test_formatted(self):    self.assertEqual(normalize_phone("+91 98765-43210"), "+919876543210")
    def test_invalid(self):
        with self.assertRaises(ValueError):
            normalize_phone("12345")

suite = unittest.TestLoader().loadTestsFromTestCase(TestNormalizePhone)
result = unittest.TextTestRunner(verbosity=0, stream=open("/dev/null", "w")).run(suite)
print("Tests run:", result.testsRun, "| failures:", len(result.failures), "| errors:", len(result.errors))
```

## Expected Output

```output
Tests run: 3 | failures: 0 | errors: 0
```

In a project you would save tests in `tests/test_phone.py` and run `pytest` or `python -m unittest`; here the runner is called directly so the result prints.

## Comparisons

| Unit test | Integration test |
|---|---|
| One function/class | Several components together |
| No real DB/API (mocks) | Real or containerized dependencies |
| Milliseconds | Seconds to minutes |
| Pinpoints the failing logic | Finds wiring/config problems |

## Common Mistakes

- Testing only the happy path.
- Tests that call real production systems.
- Giant functions that are hard to test — split logic from I/O.

## Interview Questions

### Q: What is unit testing?
> level: Basic | type: Definition | exp: Fresher

Writing automated tests that check small isolated units of code, like functions, produce expected outputs for given inputs, including edge cases.

### Q: How do you unit test a PySpark transformation?
> level: Intermediate | type: Coding | exp: 1–2 years

Put the logic in a function that takes and returns DataFrames, create a small input DataFrame in a local SparkSession fixture, run the function and compare the collected output with expected rows (or use `assertDataFrameEqual` in newer Spark).

### Q: What is mocking?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Replacing a real dependency (API, database, clock) with a fake object that returns controlled responses, so a unit test is fast, deterministic and isolated. Python provides `unittest.mock`.

## Practice

1. Add a test for `"091-9876543210"` and decide the expected behaviour.
2. Write tests for a function that converts "yes"/"no" to booleans.

## Summary

- Unit test = **small, isolated, automated, fast**.
- Arrange–Act–Assert; cover edge cases.
- Separate logic from I/O to test it.
