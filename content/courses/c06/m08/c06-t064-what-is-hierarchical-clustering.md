---
id: c06-t064
title: "What is hierarchical clustering?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [machine-learning, what-is-hierarchical-clustering]
objectives:
  - Give an accurate short interview definition.
  - Explain the main mechanism and relevant use case.
prerequisites: [c06-t063]
related: [c06-t065]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial topic-specific course draft pending detailed editorial review.
---

## Interview Question

**What is hierarchical clustering?**

## Technical Definition

Hierarchical clustering builds nested clusters through successive merging or splitting and represents their relationships with a dendrogram.

## Simple Explanation

Consider this real engineering problem: Group customers by purchasing behavior without preassigned segment labels. The concept in this lesson helps describe one specific part of that work. **Hierarchical clustering builds nested clusters through successive merging or splitting and represents their relationships with a dendrogram.**

## Why It Matters

Hierarchical clustering builds nested clusters through successive merging or splitting and represents their relationships with a dendrogram. Choosing a suitable method matters because model quality depends on data, evaluation and whether the technique fits the problem.

## How It Works Internally

1. **Define the input and objective.** Identify what is known, what must be predicted or discovered, and how success is measured.
2. **Apply the concept.** Hierarchical clustering builds nested clusters through successive merging or splitting and represents their relationships with a dendrogram.
3. **Evaluate the result.** Compare against a suitable baseline or independent evidence, and check failure cases.
4. **Avoid leakage and misuse.** Keep training and evaluation data separated and check the assumptions of the chosen technique.

## Visual Explanation

This diagram shows how **What is hierarchical clustering?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  I["choose k = 3<br/>random centroids"] --> A["assign each point to nearest centroid"]
  A --> U["move centroid to mean of its points"]
  U --> Q{"centroids stable?"}
  Q -->|"no"| A
  Q -->|"yes"| C["3 clusters"]
```

## Real-World Example

Group customers by purchasing behavior without preassigned segment labels.

The relevant concept is: Hierarchical clustering builds nested clusters through successive merging or splitting and represents their relationships with a dendrogram.

## Common Mistakes

- Applying a technique without checking its assumptions or the problem type.
- Using training data to estimate final real-world performance.
- Treating one good demonstration as proof of generalization.

## Troubleshooting

If a model behaves unexpectedly, check the input schema, data distribution, labels or objective, preprocessing, split strategy and evaluation metric. Reproduce the failure on a small controlled dataset before changing parameters.

## Interview Questions

### Q: What is hierarchical clustering?
> level: Basic | type: Definition | exp: Fresher

Hierarchical clustering builds nested clusters through successive merging or splitting and represents their relationships with a dendrogram.

### Q: When would this be useful?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Group customers by purchasing behavior without preassigned segment labels. The choice must be validated against data and evaluation requirements.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is hierarchical clustering?</summary>

**Answer:** Hierarchical clustering builds nested clusters through successive merging or splitting and represents their relationships with a dendrogram.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify how this concept applies to the real-world example.
3. Describe a failure case and a metric or check that would detect it.

## Summary

- Hierarchical clustering builds nested clusters through successive merging or splitting and represents their relationships with a dendrogram.
- Group customers by purchasing behavior without preassigned segment labels.
