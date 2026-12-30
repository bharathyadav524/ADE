---
id: c05-t036
title: "What is explainability?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [artificial-intelligence, what-is-explainability]
objectives:
  - Explain the concept accurately in an interview.
  - Connect it to a concrete real-world example.
prerequisites: [c05-t035]
related: [c05-t037]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific course-wide draft pending full editorial and visual review.
---

## Interview Question

**What is explainability?**

## Technical Definition

Explainability describes methods that help people understand why an AI system produced an output, through interpretable models, feature attributions or explanations of decisions. Explanations may approximate complex model behavior.

## Detailed Explanation

Explainability describes methods that help people understand why an AI system produced an output, through interpretable models, feature attributions or explanations of decisions. Explanations may approximate complex model behavior.

**Concrete application:** Show which ticket words contributed most to a priority prediction. The important technical question is what the system receives as input, what representation or rules it uses, and what output can be evaluated. Different AI methods solve different tasks; a model's claims must be checked against actual test results.

## Simple Explanation

Think of the situation: **Show which ticket words contributed most to a priority prediction.** The system has a particular job, not unlimited intelligence. The definition explains what kind of system or technique is being used, and the example shows the result a person would see.

## Why It Matters

Explainability describes methods that help people understand why an AI system produced an output, through interpretable models, feature attributions or explanations of decisions. Explanations may approximate complex model behavior. This distinction helps engineers select an appropriate method, collect relevant data and evaluate results instead of assuming every problem needs a large neural model.

## How It Works Internally

1. **Define the task.** Decide what input arrives and what a successful output means in this example: Show which ticket words contributed most to a priority prediction.
2. **Choose the representation or method.** Explainability describes methods that help people understand why an AI system produced an output, through interpretable models, feature attributions or explanations of decisions. Explanations may approximate complex model behavior.
3. **Process the input.** Apply the defined rules, learned parameters or search procedure, depending on the concept.
4. **Evaluate the result.** Check accuracy, failure cases, safety and suitability for the task.

## Visual Explanation

This diagram shows how **What is explainability?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  M["model prediction: loan rejected"] --> X["explainer (SHAP / LIME)"]
  X --> F1["income: -0.30"]
  X --> F2["late payments: -0.25"]
  X --> F3["tenure: +0.10"]
```

## Real-World Example

Show which ticket words contributed most to a priority prediction.

## Comparisons

**What to distinguish:** Explainability describes methods that help people understand why an AI system produced an output, through interpretable models, feature attributions or explanations of decisions. Explanations may approximate complex model behavior. Do not treat a rule-based workflow, a statistical model and a generative model as interchangeable just because all can be used in an AI application.

## Common Mistakes

- Assuming that a successful demonstration proves reliable behavior on unseen inputs.
- Confusing a specific AI technique with the whole field of AI.
- Omitting evaluation, privacy and human oversight where the application requires them.

## Troubleshooting

If an AI application gives unexpected results, inspect the input data and its representation, confirm the selected method fits the task, compare predictions with a trusted test set, and identify whether failures arise from data, rules, model behavior or integration. Avoid changing prompts or parameters without measuring the effect.

## Interview Questions

### Q: What is explainability?
> level: Basic | type: Definition | exp: Fresher

Explainability describes methods that help people understand why an AI system produced an output, through interpretable models, feature attributions or explanations of decisions. Explanations may approximate complex model behavior.

### Q: Give a real example and explain what is evaluated.
> level: Intermediate | type: Conceptual | exp: 1–2 years

Show which ticket words contributed most to a priority prediction. Evaluate whether the result meets the defined task, and measure relevant error cases rather than only showing one successful output.

## Check Your Understanding

<details>
<summary><strong>Try it:</strong> In one sentence, what does “What is explainability?” mean?</summary>

**Answer:** Explainability describes methods that help people understand why an AI system produced an output, through interpretable models, feature attributions or explanations of decisions. Explanations may approximate complex model behavior.

</details>

## Practice

1. Explain the definition in two or three sentences.
2. Identify the input, method and expected output in the example.
3. Describe one limitation or failure case and how you would test it.

## Summary

- Explainability describes methods that help people understand why an AI system produced an output, through interpretable models, feature attributions or explanations of decisions. Explanations may approximate complex model behavior.
- Show which ticket words contributed most to a priority prediction.
