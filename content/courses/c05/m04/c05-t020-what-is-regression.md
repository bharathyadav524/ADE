---
id: c05-t020
title: "What is regression?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [artificial-intelligence, what-is-regression]
objectives:
  - Explain the concept accurately in an interview.
  - Connect it to a concrete real-world example.
prerequisites: [c05-t019]
related: [c05-t021]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific course-wide draft pending full editorial and visual review.
---

## Interview Question

**What is regression?**

## Technical Definition

Regression predicts a continuous numerical target from input features. Models are evaluated with errors such as MAE or RMSE and should be tested on unseen data.

## Detailed Explanation

Regression predicts a continuous numerical target from input features. Models are evaluated with errors such as MAE or RMSE and should be tested on unseen data.

**Concrete application:** Predict tomorrow’s number of support requests. The important technical question is what the system receives as input, what representation or rules it uses, and what output can be evaluated. Different AI methods solve different tasks; a model's claims must be checked against actual test results.

## Simple Explanation

Think of the situation: **Predict tomorrow’s number of support requests.** The system has a particular job, not unlimited intelligence. The definition explains what kind of system or technique is being used, and the example shows the result a person would see.

## Why It Matters

Regression predicts a continuous numerical target from input features. Models are evaluated with errors such as MAE or RMSE and should be tested on unseen data. This distinction helps engineers select an appropriate method, collect relevant data and evaluate results instead of assuming every problem needs a large neural model.

## How It Works Internally

1. **Define the task.** Decide what input arrives and what a successful output means in this example: Predict tomorrow’s number of support requests.
2. **Choose the representation or method.** Regression predicts a continuous numerical target from input features. Models are evaluated with errors such as MAE or RMSE and should be tested on unseen data.
3. **Process the input.** Apply the defined rules, learned parameters or search procedure, depending on the concept.
4. **Evaluate the result.** Check accuracy, failure cases, safety and suitability for the task.

## Visual Explanation

This diagram shows how **What is regression?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  X["features"] --> C["Classification model"] --> CL["category<br/>spam / not spam"]
  X --> R["Regression model"] --> RV["number<br/>house price 72 lakh"]
```

## Real-World Example

Predict tomorrow’s number of support requests.

## Comparisons

**What to distinguish:** Regression predicts a continuous numerical target from input features. Models are evaluated with errors such as MAE or RMSE and should be tested on unseen data. Do not treat a rule-based workflow, a statistical model and a generative model as interchangeable just because all can be used in an AI application.

## Practical Implementation

The following is a **small educational illustration**, not a trained AI model or production system.

```python
def predict_requests(day):
    return 100 + 5 * day
print(predict_requests(3))
```

## Expected Output

```text
115
```

The output was verified by executing the Python example.

## Common Mistakes

- Assuming that a successful demonstration proves reliable behavior on unseen inputs.
- Confusing a specific AI technique with the whole field of AI.
- Omitting evaluation, privacy and human oversight where the application requires them.

## Troubleshooting

If an AI application gives unexpected results, inspect the input data and its representation, confirm the selected method fits the task, compare predictions with a trusted test set, and identify whether failures arise from data, rules, model behavior or integration. Avoid changing prompts or parameters without measuring the effect.

## Interview Questions

### Q: What is regression?
> level: Basic | type: Definition | exp: Fresher

Regression predicts a continuous numerical target from input features. Models are evaluated with errors such as MAE or RMSE and should be tested on unseen data.

### Q: Give a real example and explain what is evaluated.
> level: Intermediate | type: Conceptual | exp: 1–2 years

Predict tomorrow’s number of support requests. Evaluate whether the result meets the defined task, and measure relevant error cases rather than only showing one successful output.

## Check Your Understanding

<details>
<summary><strong>Try it:</strong> Which metric could compare a prediction of 120 with an actual value of 100?</summary>

**Answer:** Absolute error is |120 − 100| = 20. Across many predictions, MAE averages these errors.

</details>

## Practice

1. Explain the definition in two or three sentences.
2. Identify the input, method and expected output in the example.
3. Describe one limitation or failure case and how you would test it.

## Summary

- Regression predicts a continuous numerical target from input features. Models are evaluated with errors such as MAE or RMSE and should be tested on unseen data.
- Predict tomorrow’s number of support requests.
