---
id: c06-t102
title: "What is a policy?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [machine-learning, what-is-a-policy]
objectives:
  - Give an accurate short interview definition.
  - Explain the main mechanism and relevant use case.
prerequisites: [c06-t101]
related: [c06-t103]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial topic-specific course draft pending detailed editorial review.
---

## Interview Question

**What is a policy?**

## Technical Definition

A policy maps observed states or histories to actions or action probabilities, specifying an RL agent's behavior.

## Simple Explanation

Consider this real engineering problem: Train an agent to choose actions in a simulated environment using rewards and a policy. The concept in this lesson helps describe one specific part of that work. **A policy maps observed states or histories to actions or action probabilities, specifying an RL agent's behavior.**

## Why It Matters

A policy maps observed states or histories to actions or action probabilities, specifying an RL agent's behavior. Choosing a suitable method matters because model quality depends on data, evaluation and whether the technique fits the problem.

## How It Works Internally

1. **Define the input and objective.** Identify what is known, what must be predicted or discovered, and how success is measured.
2. **Apply the concept.** A policy maps observed states or histories to actions or action probabilities, specifying an RL agent's behavior.
3. **Evaluate the result.** Compare against a suitable baseline or independent evidence, and check failure cases.
4. **Avoid leakage and misuse.** Keep training and evaluation data separated and check the assumptions of the chosen technique.

## Visual Explanation

Concept map for **What is a policy?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Machine Learning<br/>module: Reinforcement Learning Basics"] --> T(["What is a policy?"])
  T --> D["What it is<br/>A policy maps observed states or<br/>histories to actions or action<br/>probabilities, specifying an RL<br/>agent's behavior."]
  T --> W["Why it matters<br/>A policy maps observed states or<br/>histories to actions or action<br/>probabilities, specifying an RL<br/>..."]
  D --> E["Real example<br/>Train an agent to choose actions<br/>in a simulated environment using<br/>rewards and a policy."]
  D --> M["Watch out<br/>Applying a technique without<br/>checking its assumptions or the<br/>problem type."]
```

## Real-World Example

Train an agent to choose actions in a simulated environment using rewards and a policy.

The relevant concept is: A policy maps observed states or histories to actions or action probabilities, specifying an RL agent's behavior.

## Common Mistakes

- Applying a technique without checking its assumptions or the problem type.
- Using training data to estimate final real-world performance.
- Treating one good demonstration as proof of generalization.

## Troubleshooting

If a model behaves unexpectedly, check the input schema, data distribution, labels or objective, preprocessing, split strategy and evaluation metric. Reproduce the failure on a small controlled dataset before changing parameters.

## Interview Questions

### Q: What is a policy?
> level: Basic | type: Definition | exp: Fresher

A policy maps observed states or histories to actions or action probabilities, specifying an RL agent's behavior.

### Q: When would this be useful?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Train an agent to choose actions in a simulated environment using rewards and a policy. The choice must be validated against data and evaluation requirements.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is a policy?</summary>

**Answer:** A policy maps observed states or histories to actions or action probabilities, specifying an RL agent's behavior.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify how this concept applies to the real-world example.
3. Describe a failure case and a metric or check that would detect it.

## Summary

- A policy maps observed states or histories to actions or action probabilities, specifying an RL agent's behavior.
- Train an agent to choose actions in a simulated environment using rewards and a policy.
