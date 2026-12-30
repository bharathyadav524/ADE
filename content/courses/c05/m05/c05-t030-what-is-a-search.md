---
id: c05-t030
title: "What is A* search?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [artificial-intelligence, what-is-a-search]
objectives:
  - Explain the concept accurately in an interview.
  - Connect it to a concrete real-world example.
prerequisites: [c05-t029]
related: [c05-t031]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific course-wide draft pending full editorial and visual review.
---

## Interview Question

**What is A* search?**

## Technical Definition

A* is a best-first search algorithm prioritizing states by f(n)=g(n)+h(n), where g is cost so far and h estimates remaining cost. With suitable admissible and consistent heuristics, A* finds optimal paths.

## Detailed Explanation

A* is a best-first search algorithm prioritizing states by f(n)=g(n)+h(n), where g is cost so far and h estimates remaining cost. With suitable admissible and consistent heuristics, A* finds optimal paths.

**Concrete application:** Navigate a grid using Manhattan distance as a heuristic. The important technical question is what the system receives as input, what representation or rules it uses, and what output can be evaluated. Different AI methods solve different tasks; a model's claims must be checked against actual test results.

## Simple Explanation

Think of the situation: **Navigate a grid using Manhattan distance as a heuristic.** The system has a particular job, not unlimited intelligence. The definition explains what kind of system or technique is being used, and the example shows the result a person would see.

## Why It Matters

A* is a best-first search algorithm prioritizing states by f(n)=g(n)+h(n), where g is cost so far and h estimates remaining cost. With suitable admissible and consistent heuristics, A* finds optimal paths. This distinction helps engineers select an appropriate method, collect relevant data and evaluate results instead of assuming every problem needs a large neural model.

## How It Works Internally

1. **Define the task.** Decide what input arrives and what a successful output means in this example: Navigate a grid using Manhattan distance as a heuristic.
2. **Choose the representation or method.** A* is a best-first search algorithm prioritizing states by f(n)=g(n)+h(n), where g is cost so far and h estimates remaining cost. With suitable admissible and consistent heuristics, A* finds optimal paths.
3. **Process the input.** Apply the defined rules, learned parameters or search procedure, depending on the concept.
4. **Evaluate the result.** Check accuracy, failure cases, safety and suitability for the task.

## Visual Explanation

Concept map for **What is A* search?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Artificial Intelligence Fundamentals<br/>module: AI Search & Reasoning"] --> T(["What is A* search?"])
  T --> D["What it is<br/>A* is a best-first search<br/>algorithm prioritizing states by<br/>f(n)=g(n)+h(n), where g is cost so<br/>far and h estimates ..."]
  T --> W["Why it matters<br/>A* is a best-first search<br/>algorithm prioritizing states by<br/>f(n)=g(n)+h(n), where g is cost so<br/>far ..."]
  D --> E["Real example<br/>Navigate a grid using Manhattan<br/>distance as a heuristic."]
  D --> M["Watch out<br/>Assuming that a successful<br/>demonstration proves reliable<br/>behavior on unseen inputs."]
```

## Real-World Example

Navigate a grid using Manhattan distance as a heuristic.

## Comparisons

**What to distinguish:** A* is a best-first search algorithm prioritizing states by f(n)=g(n)+h(n), where g is cost so far and h estimates remaining cost. With suitable admissible and consistent heuristics, A* finds optimal paths. Do not treat a rule-based workflow, a statistical model and a generative model as interchangeable just because all can be used in an AI application.

## Practical Implementation

The following is a **small educational illustration**, not a trained AI model or production system.

```python
g = 3  # cost so far
h = 5  # estimated remaining cost
print(g + h)
```

## Expected Output

```text
8
```

The output was verified by executing the Python example.

## Common Mistakes

- Assuming that a successful demonstration proves reliable behavior on unseen inputs.
- Confusing a specific AI technique with the whole field of AI.
- Omitting evaluation, privacy and human oversight where the application requires them.

## Troubleshooting

If an AI application gives unexpected results, inspect the input data and its representation, confirm the selected method fits the task, compare predictions with a trusted test set, and identify whether failures arise from data, rules, model behavior or integration. Avoid changing prompts or parameters without measuring the effect.

## Interview Questions

### Q: What is A* search?
> level: Basic | type: Definition | exp: Fresher

A* is a best-first search algorithm prioritizing states by f(n)=g(n)+h(n), where g is cost so far and h estimates remaining cost. With suitable admissible and consistent heuristics, A* finds optimal paths.

### Q: Give a real example and explain what is evaluated.
> level: Intermediate | type: Conceptual | exp: 1–2 years

Navigate a grid using Manhattan distance as a heuristic. Evaluate whether the result meets the defined task, and measure relevant error cases rather than only showing one successful output.

## Check Your Understanding

<details>
<summary><strong>Try it:</strong> What does h(n) mean in A*?</summary>

**Answer:** It estimates the remaining cost from state n to the goal. An admissible heuristic never overestimates the true remaining cost.

</details>

## Practice

1. Explain the definition in two or three sentences.
2. Identify the input, method and expected output in the example.
3. Describe one limitation or failure case and how you would test it.

## Summary

- A* is a best-first search algorithm prioritizing states by f(n)=g(n)+h(n), where g is cost so far and h estimates remaining cost. With suitable admissible and consistent heuristics, A* finds optimal paths.
- Navigate a grid using Manhattan distance as a heuristic.
