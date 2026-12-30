---
id: c06-t101
title: "What is reward?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [machine-learning, what-is-reward]
objectives:
  - Give an accurate short interview definition.
  - Explain the main mechanism and relevant use case.
prerequisites: [c06-t100]
related: [c06-t102]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial topic-specific course draft pending detailed editorial review.
---

## Interview Question

**What is reward?**

## Technical Definition

Reward is the numerical feedback an environment provides after an action or transition, defining what behavior an RL agent should optimize.

## Simple Explanation

Consider this real engineering problem: Train an agent to choose actions in a simulated environment using rewards and a policy. The concept in this lesson helps describe one specific part of that work. **Reward is the numerical feedback an environment provides after an action or transition, defining what behavior an RL agent should optimize.**

## Why It Matters

Reward is the numerical feedback an environment provides after an action or transition, defining what behavior an RL agent should optimize. Choosing a suitable method matters because model quality depends on data, evaluation and whether the technique fits the problem.

## How It Works Internally

1. **Define the input and objective.** Identify what is known, what must be predicted or discovered, and how success is measured.
2. **Apply the concept.** Reward is the numerical feedback an environment provides after an action or transition, defining what behavior an RL agent should optimize.
3. **Evaluate the result.** Compare against a suitable baseline or independent evidence, and check failure cases.
4. **Avoid leakage and misuse.** Keep training and evaluation data separated and check the assumptions of the chosen technique.

## Visual Explanation

Concept map for **What is reward?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Machine Learning<br/>module: Reinforcement Learning Basics"] --> T(["What is reward?"])
  T --> D["What it is<br/>Reward is the numerical feedback<br/>an environment provides after an<br/>action or transition, defining<br/>what behavior an RL ..."]
  T --> W["Why it matters<br/>Reward is the numerical feedback<br/>an environment provides after an<br/>action or transition, defining ..."]
  D --> E["Real example<br/>Train an agent to choose actions<br/>in a simulated environment using<br/>rewards and a policy."]
  D --> M["Watch out<br/>Applying a technique without<br/>checking its assumptions or the<br/>problem type."]
```

## Real-World Example

Train an agent to choose actions in a simulated environment using rewards and a policy.

The relevant concept is: Reward is the numerical feedback an environment provides after an action or transition, defining what behavior an RL agent should optimize.

## Common Mistakes

- Applying a technique without checking its assumptions or the problem type.
- Using training data to estimate final real-world performance.
- Treating one good demonstration as proof of generalization.

## Troubleshooting

If a model behaves unexpectedly, check the input schema, data distribution, labels or objective, preprocessing, split strategy and evaluation metric. Reproduce the failure on a small controlled dataset before changing parameters.

## Interview Questions

### Q: What is reward?
> level: Basic | type: Definition | exp: Fresher

Reward is the numerical feedback an environment provides after an action or transition, defining what behavior an RL agent should optimize.

### Q: When would this be useful?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Train an agent to choose actions in a simulated environment using rewards and a policy. The choice must be validated against data and evaluation requirements.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is reward?</summary>

**Answer:** Reward is the numerical feedback an environment provides after an action or transition, defining what behavior an RL agent should optimize.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify how this concept applies to the real-world example.
3. Describe a failure case and a metric or check that would detect it.

## Summary

- Reward is the numerical feedback an environment provides after an action or transition, defining what behavior an RL agent should optimize.
- Train an agent to choose actions in a simulated environment using rewards and a policy.
