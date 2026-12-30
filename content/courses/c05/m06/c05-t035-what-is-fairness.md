---
id: c05-t035
title: "What is fairness?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [artificial-intelligence, what-is-fairness]
objectives:
  - Explain the concept accurately in an interview.
  - Connect it to a concrete real-world example.
prerequisites: [c05-t034]
related: [c05-t036]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific course-wide draft pending full editorial and visual review.
---

## Interview Question

**What is fairness?**

## Technical Definition

Fairness in AI concerns whether model outcomes and errors are appropriate across affected groups, considering context and competing fairness metrics. No single metric guarantees fairness in every application.

## Detailed Explanation

Fairness in AI concerns whether model outcomes and errors are appropriate across affected groups, considering context and competing fairness metrics. No single metric guarantees fairness in every application.

**Concrete application:** Evaluate whether a classifier has substantially different error rates across relevant user groups. The important technical question is what the system receives as input, what representation or rules it uses, and what output can be evaluated. Different AI methods solve different tasks; a model's claims must be checked against actual test results.

## Simple Explanation

Think of the situation: **Evaluate whether a classifier has substantially different error rates across relevant user groups.** The system has a particular job, not unlimited intelligence. The definition explains what kind of system or technique is being used, and the example shows the result a person would see.

## Why It Matters

Fairness in AI concerns whether model outcomes and errors are appropriate across affected groups, considering context and competing fairness metrics. No single metric guarantees fairness in every application. This distinction helps engineers select an appropriate method, collect relevant data and evaluate results instead of assuming every problem needs a large neural model.

## How It Works Internally

1. **Define the task.** Decide what input arrives and what a successful output means in this example: Evaluate whether a classifier has substantially different error rates across relevant user groups.
2. **Choose the representation or method.** Fairness in AI concerns whether model outcomes and errors are appropriate across affected groups, considering context and competing fairness metrics. No single metric guarantees fairness in every application.
3. **Process the input.** Apply the defined rules, learned parameters or search procedure, depending on the concept.
4. **Evaluate the result.** Check accuracy, failure cases, safety and suitability for the task.

## Visual Explanation

Concept map for **What is fairness?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Artificial Intelligence Fundamentals<br/>module: Responsible AI"] --> T(["What is fairness?"])
  T --> D["What it is<br/>Fairness in AI concerns whether<br/>model outcomes and errors are<br/>appropriate across affected<br/>groups, considering context ..."]
  T --> W["Why it matters<br/>Fairness in AI concerns whether<br/>model outcomes and errors are<br/>appropriate across affected groups<br/>..."]
  D --> E["Real example<br/>Evaluate whether a classifier has<br/>substantially different error<br/>rates across relevant user groups."]
  D --> M["Watch out<br/>Assuming that a successful<br/>demonstration proves reliable<br/>behavior on unseen inputs."]
```

## Real-World Example

Evaluate whether a classifier has substantially different error rates across relevant user groups.

## Comparisons

**What to distinguish:** Fairness in AI concerns whether model outcomes and errors are appropriate across affected groups, considering context and competing fairness metrics. No single metric guarantees fairness in every application. Do not treat a rule-based workflow, a statistical model and a generative model as interchangeable just because all can be used in an AI application.

## Common Mistakes

- Assuming that a successful demonstration proves reliable behavior on unseen inputs.
- Confusing a specific AI technique with the whole field of AI.
- Omitting evaluation, privacy and human oversight where the application requires them.

## Troubleshooting

If an AI application gives unexpected results, inspect the input data and its representation, confirm the selected method fits the task, compare predictions with a trusted test set, and identify whether failures arise from data, rules, model behavior or integration. Avoid changing prompts or parameters without measuring the effect.

## Interview Questions

### Q: What is fairness?
> level: Basic | type: Definition | exp: Fresher

Fairness in AI concerns whether model outcomes and errors are appropriate across affected groups, considering context and competing fairness metrics. No single metric guarantees fairness in every application.

### Q: Give a real example and explain what is evaluated.
> level: Intermediate | type: Conceptual | exp: 1–2 years

Evaluate whether a classifier has substantially different error rates across relevant user groups. Evaluate whether the result meets the defined task, and measure relevant error cases rather than only showing one successful output.

## Check Your Understanding

<details>
<summary><strong>Try it:</strong> In one sentence, what does “What is fairness?” mean?</summary>

**Answer:** Fairness in AI concerns whether model outcomes and errors are appropriate across affected groups, considering context and competing fairness metrics. No single metric guarantees fairness in every application.

</details>

## Practice

1. Explain the definition in two or three sentences.
2. Identify the input, method and expected output in the example.
3. Describe one limitation or failure case and how you would test it.

## Summary

- Fairness in AI concerns whether model outcomes and errors are appropriate across affected groups, considering context and competing fairness metrics. No single metric guarantees fairness in every application.
- Evaluate whether a classifier has substantially different error rates across relevant user groups.
