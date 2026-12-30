---
id: c05-t019
title: "What is classification?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [artificial-intelligence, what-is-classification]
objectives:
  - Explain the concept accurately in an interview.
  - Connect it to a concrete real-world example.
prerequisites: [c05-t018]
related: [c05-t020]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific course-wide draft pending full editorial and visual review.
---

## Interview Question

**What is classification?**

## Technical Definition

Classification predicts one or more discrete categories from an input, usually using learned decision boundaries or class probabilities. It differs from regression, which predicts numerical quantities.

## Detailed Explanation

Classification predicts one or more discrete categories from an input, usually using learned decision boundaries or class probabilities. It differs from regression, which predicts numerical quantities.

**Concrete application:** Predict whether a ticket is Network, Software or Hardware. The important technical question is what the system receives as input, what representation or rules it uses, and what output can be evaluated. Different AI methods solve different tasks; a model's claims must be checked against actual test results.

## Simple Explanation

Think of the situation: **Predict whether a ticket is Network, Software or Hardware.** The system has a particular job, not unlimited intelligence. The definition explains what kind of system or technique is being used, and the example shows the result a person would see.

## Why It Matters

Classification predicts one or more discrete categories from an input, usually using learned decision boundaries or class probabilities. It differs from regression, which predicts numerical quantities. This distinction helps engineers select an appropriate method, collect relevant data and evaluate results instead of assuming every problem needs a large neural model.

## How It Works Internally

1. **Define the task.** Decide what input arrives and what a successful output means in this example: Predict whether a ticket is Network, Software or Hardware.
2. **Choose the representation or method.** Classification predicts one or more discrete categories from an input, usually using learned decision boundaries or class probabilities. It differs from regression, which predicts numerical quantities.
3. **Process the input.** Apply the defined rules, learned parameters or search procedure, depending on the concept.
4. **Evaluate the result.** Check accuracy, failure cases, safety and suitability for the task.

## Visual Explanation

This diagram shows how **What is classification?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  X["features"] --> C["Classification model"] --> CL["category<br/>spam / not spam"]
  X --> R["Regression model"] --> RV["number<br/>house price 72 lakh"]
```

## Real-World Example

Predict whether a ticket is Network, Software or Hardware.

## Comparisons

**What to distinguish:** Classification predicts one or more discrete categories from an input, usually using learned decision boundaries or class probabilities. It differs from regression, which predicts numerical quantities. Do not treat a rule-based workflow, a statistical model and a generative model as interchangeable just because all can be used in an AI application.

## Practical Implementation

The following is a **small educational illustration**, not a trained AI model or production system.

```python
def classify_ticket(text):
    return "Network" if "vpn" in text.lower() else "Other"
print(classify_ticket("VPN issue"))
```

## Expected Output

```text
Network
```

The output was verified by executing the Python example.

## Common Mistakes

- Assuming that a successful demonstration proves reliable behavior on unseen inputs.
- Confusing a specific AI technique with the whole field of AI.
- Omitting evaluation, privacy and human oversight where the application requires them.

## Troubleshooting

If an AI application gives unexpected results, inspect the input data and its representation, confirm the selected method fits the task, compare predictions with a trusted test set, and identify whether failures arise from data, rules, model behavior or integration. Avoid changing prompts or parameters without measuring the effect.

## Interview Questions

### Q: What is classification?
> level: Basic | type: Definition | exp: Fresher

Classification predicts one or more discrete categories from an input, usually using learned decision boundaries or class probabilities. It differs from regression, which predicts numerical quantities.

### Q: Give a real example and explain what is evaluated.
> level: Intermediate | type: Conceptual | exp: 1–2 years

Predict whether a ticket is Network, Software or Hardware. Evaluate whether the result meets the defined task, and measure relevant error cases rather than only showing one successful output.

## Check Your Understanding

<details>
<summary><strong>Try it:</strong> Is predicting tomorrow’s sales total classification?</summary>

**Answer:** No. It is regression because the target is a numerical quantity.

</details>

## Practice

1. Explain the definition in two or three sentences.
2. Identify the input, method and expected output in the example.
3. Describe one limitation or failure case and how you would test it.

## Summary

- Classification predicts one or more discrete categories from an input, usually using learned decision boundaries or class probabilities. It differs from regression, which predicts numerical quantities.
- Predict whether a ticket is Network, Software or Hardware.
