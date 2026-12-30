---
id: c05-t014
title: "What is a model?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [artificial-intelligence, what-is-a-model]
objectives:
  - Explain the concept accurately in an interview.
  - Connect it to a concrete real-world example.
prerequisites: [c05-t013]
related: [c05-t015]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific course-wide draft pending full editorial and visual review.
---

## Interview Question

**What is a model?**

## Technical Definition

An AI model is a mathematical or computational representation that maps inputs to outputs according to rules or learned parameters. A trained model applies parameters estimated during training.

## Detailed Explanation

An AI model is a mathematical or computational representation that maps inputs to outputs according to rules or learned parameters. A trained model applies parameters estimated during training.

**Concrete application:** A classifier maps a support-ticket description to a predicted category. The important technical question is what the system receives as input, what representation or rules it uses, and what output can be evaluated. Different AI methods solve different tasks; a model's claims must be checked against actual test results.

## Simple Explanation

Think of the situation: **A classifier maps a support-ticket description to a predicted category.** The system has a particular job, not unlimited intelligence. The definition explains what kind of system or technique is being used, and the example shows the result a person would see.

## Why It Matters

An AI model is a mathematical or computational representation that maps inputs to outputs according to rules or learned parameters. A trained model applies parameters estimated during training. This distinction helps engineers select an appropriate method, collect relevant data and evaluate results instead of assuming every problem needs a large neural model.

## How It Works Internally

1. **Define the task.** Decide what input arrives and what a successful output means in this example: A classifier maps a support-ticket description to a predicted category.
2. **Choose the representation or method.** An AI model is a mathematical or computational representation that maps inputs to outputs according to rules or learned parameters. A trained model applies parameters estimated during training.
3. **Process the input.** Apply the defined rules, learned parameters or search procedure, depending on the concept.
4. **Evaluate the result.** Check accuracy, failure cases, safety and suitability for the task.

## Visual Explanation

Concept map for **What is a model?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Artificial Intelligence Fundamentals<br/>module: How AI Systems Work"] --> T(["What is a model?"])
  T --> D["What it is<br/>An AI model is a mathematical or<br/>computational representation that<br/>maps inputs to outputs according<br/>to rules or learned ..."]
  T --> W["Why it matters<br/>An AI model is a mathematical or<br/>computational representation that<br/>maps inputs to outputs according<br/>..."]
  D --> E["Real example<br/>A classifier maps a support-ticket<br/>description to a predicted<br/>category."]
  D --> M["Watch out<br/>Assuming that a successful<br/>demonstration proves reliable<br/>behavior on unseen inputs."]
```

## Real-World Example

A classifier maps a support-ticket description to a predicted category.

## Comparisons

**What to distinguish:** An AI model is a mathematical or computational representation that maps inputs to outputs according to rules or learned parameters. A trained model applies parameters estimated during training. Do not treat a rule-based workflow, a statistical model and a generative model as interchangeable just because all can be used in an AI application.

## Common Mistakes

- Assuming that a successful demonstration proves reliable behavior on unseen inputs.
- Confusing a specific AI technique with the whole field of AI.
- Omitting evaluation, privacy and human oversight where the application requires them.

## Troubleshooting

If an AI application gives unexpected results, inspect the input data and its representation, confirm the selected method fits the task, compare predictions with a trusted test set, and identify whether failures arise from data, rules, model behavior or integration. Avoid changing prompts or parameters without measuring the effect.

## Interview Questions

### Q: What is a model?
> level: Basic | type: Definition | exp: Fresher

An AI model is a mathematical or computational representation that maps inputs to outputs according to rules or learned parameters. A trained model applies parameters estimated during training.

### Q: Give a real example and explain what is evaluated.
> level: Intermediate | type: Conceptual | exp: 1–2 years

A classifier maps a support-ticket description to a predicted category. Evaluate whether the result meets the defined task, and measure relevant error cases rather than only showing one successful output.

## Check Your Understanding

<details>
<summary><strong>Try it:</strong> In one sentence, what does “What is a model?” mean?</summary>

**Answer:** An AI model is a mathematical or computational representation that maps inputs to outputs according to rules or learned parameters. A trained model applies parameters estimated during training.

</details>

## Practice

1. Explain the definition in two or three sentences.
2. Identify the input, method and expected output in the example.
3. Describe one limitation or failure case and how you would test it.

## Summary

- An AI model is a mathematical or computational representation that maps inputs to outputs according to rules or learned parameters. A trained model applies parameters estimated during training.
- A classifier maps a support-ticket description to a predicted category.
