---
id: c02-t090
title: "What is a dictionary?"
status: published
sample: false
difficulty: Intermediate
version: 1.0.0
updated: 2026-12-09
tags: [python, what-is-a-dictionary, dictionaries]
objectives:
  - Explain "What is a dictionary?" in simple English.
  - Identify the role of this concept in a working Python program.
prerequisites: [c02-t089]
related: [c02-t091]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Reviewed demonstration lesson with a tested code example.
---

## Interview Question

**What is a dictionary?**

## Technical Definition

A dictionary is a mutable mapping from hashable keys to values. Modern Python dictionaries preserve insertion order and typically provide efficient key lookup through hashing.

## Simple Explanation

Use dictionaries for fast lookups by meaningful keys such as email addresses. Think of the everyday scenario of looking up a user by email address. Focus on what the input looks like, which Python feature handles it, and how the result changes.

## Why It Matters

Use dictionaries for fast lookups by meaningful keys such as email addresses.

## How It Works Internally

1. **Identify the input:** In the scenario, looking up a user by email address.
2. **Follow the mechanism:** Keys must be hashable; values can be any objects.
3. **Observe the output:** The program produces a value, change in state, or effect depending on the operation.
4. **Check the rule:** Dictionary keys must be hashable and mapping lookup is typically efficient.

## Visual Explanation

This diagram shows how **What is a dictionary?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  K["key 'apple'"] --> H["hash('apple')"] --> IDX["bucket index = hash % table size"]
  IDX --> SLOT["slot: ('apple', 5)"]
  SLOT --> R["d['apple'] -> 5  (average O(1))"]
```

## Real-World Example

A developer is looking up a user by email address. The program must follow Python's actual rules for this operation. Use dictionaries for fast lookups by meaningful keys such as email addresses. Keys must be hashable; values can be any objects.

## Comparisons

**Important boundary:** Dictionary keys must be hashable and mapping lookup is typically efficient. Do not assume the behavior is identical across Python implementations, data types or workloads.

## Syntax and Practical Example

```python
user = {"id": 7, "name": "Asha"}
print(user["name"])
```

## Verified Output

```text
Asha
```

## Common Mistakes

A frequent mistake is assuming that the surface syntax fully explains runtime behavior. Dictionary keys must be hashable and mapping lookup is typically efficient. Always check the actual type, value, input constraints and exception behavior rather than memorizing a label.

## Troubleshooting

If the example behaves unexpectedly, reproduce the input, inspect the type and value, read the exception traceback if one appears, and isolate the smallest expression that fails. For performance questions, measure first and compare alternatives on representative inputs.

## Interview Questions

### Q: What is a dictionary?
> level: Basic | type: Definition | exp: Fresher

A dictionary is a mutable mapping of hashable keys to values; modern Python preserves insertion order.

### Q: Explain the internal mechanism behind what is a dictionary.
> level: Intermediate | type: Internal working | exp: 1–2 years

Keys must be hashable; values can be any objects.

### Q: When would you use this in a real Python application?
> level: Advanced | type: Scenario-based | exp: 3–4 years

When looking up a user by email address, the choice matters because dictionary keys must be hashable and mapping lookup is typically efficient. Validate assumptions with a focused test and consider edge cases.

## Practice

1. Read the example and predict its output before running it.
2. Change one input value or data type. Explain the result.
3. Describe one error case and how you would detect it.

## Summary

- A dictionary is a mutable mapping of hashable keys to values; modern Python preserves insertion order.
- Dictionary keys must be hashable and mapping lookup is typically efficient.
