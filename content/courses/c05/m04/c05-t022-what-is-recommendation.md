---
id: c05-t022
title: "What is recommendation?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [artificial-intelligence, what-is-recommendation]
objectives:
  - Explain the concept accurately in an interview.
  - Connect it to a concrete real-world example.
prerequisites: [c05-t021]
related: [c05-t023]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific course-wide draft pending full editorial and visual review.
---

## Interview Question

**What is recommendation?**

## Technical Definition

Recommendation systems rank or select items likely to be relevant to a user using content, interactions or learned preferences. Offline accuracy and real-user outcomes may differ.

## Detailed Explanation

Recommendation systems rank or select items likely to be relevant to a user using content, interactions or learned preferences. Offline accuracy and real-user outcomes may differ.

**Concrete application:** Suggest a troubleshooting article based on a ticket’s description. The important technical question is what the system receives as input, what representation or rules it uses, and what output can be evaluated. Different AI methods solve different tasks; a model's claims must be checked against actual test results.

## Simple Explanation

Think of the situation: **Suggest a troubleshooting article based on a ticket’s description.** The system has a particular job, not unlimited intelligence. The definition explains what kind of system or technique is being used, and the example shows the result a person would see.

## Why It Matters

Recommendation systems rank or select items likely to be relevant to a user using content, interactions or learned preferences. Offline accuracy and real-user outcomes may differ. This distinction helps engineers select an appropriate method, collect relevant data and evaluate results instead of assuming every problem needs a large neural model.

## How It Works Internally

1. **Define the task.** Decide what input arrives and what a successful output means in this example: Suggest a troubleshooting article based on a ticket’s description.
2. **Choose the representation or method.** Recommendation systems rank or select items likely to be relevant to a user using content, interactions or learned preferences. Offline accuracy and real-user outcomes may differ.
3. **Process the input.** Apply the defined rules, learned parameters or search procedure, depending on the concept.
4. **Evaluate the result.** Check accuracy, failure cases, safety and suitability for the task.

## Visual Explanation

This diagram shows how **What is recommendation?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  EVT["user events"] --> CG["candidate generation (1,000 items)"]
  CG --> RK["ranking model (top 50)"]
  RK --> RR["business rules, diversity"]
  RR --> UI["top 10 shown"]
  UI --> EVT
```

## Real-World Example

Suggest a troubleshooting article based on a ticket’s description.

## Comparisons

**What to distinguish:** Recommendation systems rank or select items likely to be relevant to a user using content, interactions or learned preferences. Offline accuracy and real-user outcomes may differ. Do not treat a rule-based workflow, a statistical model and a generative model as interchangeable just because all can be used in an AI application.

## Common Mistakes

- Assuming that a successful demonstration proves reliable behavior on unseen inputs.
- Confusing a specific AI technique with the whole field of AI.
- Omitting evaluation, privacy and human oversight where the application requires them.

## Troubleshooting

If an AI application gives unexpected results, inspect the input data and its representation, confirm the selected method fits the task, compare predictions with a trusted test set, and identify whether failures arise from data, rules, model behavior or integration. Avoid changing prompts or parameters without measuring the effect.

## Interview Questions

### Q: What is recommendation?
> level: Basic | type: Definition | exp: Fresher

Recommendation systems rank or select items likely to be relevant to a user using content, interactions or learned preferences. Offline accuracy and real-user outcomes may differ.

### Q: Give a real example and explain what is evaluated.
> level: Intermediate | type: Conceptual | exp: 1–2 years

Suggest a troubleshooting article based on a ticket’s description. Evaluate whether the result meets the defined task, and measure relevant error cases rather than only showing one successful output.

## Check Your Understanding

<details>
<summary><strong>Try it:</strong> Why is predicting clicks not the same as improving user satisfaction?</summary>

**Answer:** Clicks are a proxy metric and can be optimized without improving relevance, usefulness or long-term outcomes.

</details>

## Practice

1. Explain the definition in two or three sentences.
2. Identify the input, method and expected output in the example.
3. Describe one limitation or failure case and how you would test it.

## Summary

- Recommendation systems rank or select items likely to be relevant to a user using content, interactions or learned preferences. Offline accuracy and real-user outcomes may differ.
- Suggest a troubleshooting article based on a ticket’s description.
