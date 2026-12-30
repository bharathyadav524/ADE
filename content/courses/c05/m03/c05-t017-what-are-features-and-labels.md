---
id: c05-t017
title: "What are features and labels?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [artificial-intelligence, what-are-features-and-labels]
objectives:
  - Explain the concept accurately in an interview.
  - Connect it to a concrete real-world example.
prerequisites: [c05-t016]
related: [c05-t018]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific course-wide draft pending full editorial and visual review.
---

## Interview Question

**What are features and labels?**

## Technical Definition

Features are input variables used by a model, while labels or targets are the desired outputs supplied for supervised training. Feature selection and label correctness affect generalization.

## Detailed Explanation

Features are input variables used by a model, while labels or targets are the desired outputs supplied for supervised training. Feature selection and label correctness affect generalization.

**Concrete application:** Ticket text and urgency are features; assigned support category is the label. The important technical question is what the system receives as input, what representation or rules it uses, and what output can be evaluated. Different AI methods solve different tasks; a model's claims must be checked against actual test results.

## Simple Explanation

Think of the situation: **Ticket text and urgency are features; assigned support category is the label.** The system has a particular job, not unlimited intelligence. The definition explains what kind of system or technique is being used, and the example shows the result a person would see.

## Why It Matters

Features are input variables used by a model, while labels or targets are the desired outputs supplied for supervised training. Feature selection and label correctness affect generalization. This distinction helps engineers select an appropriate method, collect relevant data and evaluate results instead of assuming every problem needs a large neural model.

## How It Works Internally

1. **Define the task.** Decide what input arrives and what a successful output means in this example: Ticket text and urgency are features; assigned support category is the label.
2. **Choose the representation or method.** Features are input variables used by a model, while labels or targets are the desired outputs supplied for supervised training. Feature selection and label correctness affect generalization.
3. **Process the input.** Apply the defined rules, learned parameters or search procedure, depending on the concept.
4. **Evaluate the result.** Check accuracy, failure cases, safety and suitability for the task.

## Visual Explanation

Concept map for **What are features and labels?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Artificial Intelligence Fundamentals<br/>module: How AI Systems Work"] --> T(["What are features and<br/>labels?"])
  T --> D["What it is<br/>Features are input variables used<br/>by a model, while labels or<br/>targets are the desired outputs<br/>supplied for supervised ..."]
  T --> W["Why it matters<br/>Features are input variables used<br/>by a model, while labels or<br/>targets are the desired outputs<br/>..."]
  D --> E["Real example<br/>Ticket text and urgency are<br/>features, assigned support<br/>category is the label."]
  D --> M["Watch out<br/>Assuming that a successful<br/>demonstration proves reliable<br/>behavior on unseen inputs."]
```

## Real-World Example

Ticket text and urgency are features; assigned support category is the label.

## Comparisons

**What to distinguish:** Features are input variables used by a model, while labels or targets are the desired outputs supplied for supervised training. Feature selection and label correctness affect generalization. Do not treat a rule-based workflow, a statistical model and a generative model as interchangeable just because all can be used in an AI application.

## Practical Implementation

The following is a **small educational illustration**, not a trained AI model or production system.

```python
record = {"words": 120, "urgent": True, "category": "Network"}
features = (record["words"], record["urgent"])
label = record["category"]
print(features, label)
```

## Expected Output

```text
(120, True) Network
```

The output was verified by executing the Python example.

## Common Mistakes

- Assuming that a successful demonstration proves reliable behavior on unseen inputs.
- Confusing a specific AI technique with the whole field of AI.
- Omitting evaluation, privacy and human oversight where the application requires them.

## Troubleshooting

If an AI application gives unexpected results, inspect the input data and its representation, confirm the selected method fits the task, compare predictions with a trusted test set, and identify whether failures arise from data, rules, model behavior or integration. Avoid changing prompts or parameters without measuring the effect.

## Interview Questions

### Q: What are features and labels?
> level: Basic | type: Definition | exp: Fresher

Features are input variables used by a model, while labels or targets are the desired outputs supplied for supervised training. Feature selection and label correctness affect generalization.

### Q: Give a real example and explain what is evaluated.
> level: Intermediate | type: Conceptual | exp: 1–2 years

Ticket text and urgency are features; assigned support category is the label. Evaluate whether the result meets the defined task, and measure relevant error cases rather than only showing one successful output.

## Check Your Understanding

<details>
<summary><strong>Try it:</strong> In a spam classifier, is the email text a feature or label?</summary>

**Answer:** The email text is input data (a feature representation). Spam or not spam is the target label.

</details>

## Practice

1. Explain the definition in two or three sentences.
2. Identify the input, method and expected output in the example.
3. Describe one limitation or failure case and how you would test it.

## Summary

- Features are input variables used by a model, while labels or targets are the desired outputs supplied for supervised training. Feature selection and label correctness affect generalization.
- Ticket text and urgency are features; assigned support category is the label.
