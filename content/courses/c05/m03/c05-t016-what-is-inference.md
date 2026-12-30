---
id: c05-t016
title: "What is inference?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [artificial-intelligence, what-is-inference]
objectives:
  - Explain the concept accurately in an interview.
  - Connect it to a concrete real-world example.
prerequisites: [c05-t015]
related: [c05-t017]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific course-wide draft pending full editorial and visual review.
---

## Interview Question

**What is inference?**

## Technical Definition

Inference is using an already trained model to produce predictions, scores or generated outputs for new inputs. It normally does not update the model’s trained weights.

## Detailed Explanation

Inference is using an already trained model to produce predictions, scores or generated outputs for new inputs. It normally does not update the model’s trained weights.

**Concrete application:** A newly submitted ticket is classified by the deployed model. The important technical question is what the system receives as input, what representation or rules it uses, and what output can be evaluated. Different AI methods solve different tasks; a model's claims must be checked against actual test results.

## Simple Explanation

Think of the situation: **A newly submitted ticket is classified by the deployed model.** The system has a particular job, not unlimited intelligence. The definition explains what kind of system or technique is being used, and the example shows the result a person would see.

## Why It Matters

Inference is using an already trained model to produce predictions, scores or generated outputs for new inputs. It normally does not update the model’s trained weights. This distinction helps engineers select an appropriate method, collect relevant data and evaluate results instead of assuming every problem needs a large neural model.

## How It Works Internally

1. **Define the task.** Decide what input arrives and what a successful output means in this example: A newly submitted ticket is classified by the deployed model.
2. **Choose the representation or method.** Inference is using an already trained model to produce predictions, scores or generated outputs for new inputs. It normally does not update the model’s trained weights.
3. **Process the input.** Apply the defined rules, learned parameters or search procedure, depending on the concept.
4. **Evaluate the result.** Check accuracy, failure cases, safety and suitability for the task.

## Visual Explanation

Concept map for **What is inference?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Artificial Intelligence Fundamentals<br/>module: How AI Systems Work"] --> T(["What is inference?"])
  T --> D["What it is<br/>Inference is using an already<br/>trained model to produce<br/>predictions, scores or generated<br/>outputs for new inputs."]
  T --> W["Why it matters<br/>Inference is using an already<br/>trained model to produce<br/>predictions, scores or generated<br/>outputs for ..."]
  D --> E["Real example<br/>A newly submitted ticket is<br/>classified by the deployed model."]
  D --> M["Watch out<br/>Assuming that a successful<br/>demonstration proves reliable<br/>behavior on unseen inputs."]
```

## Real-World Example

A newly submitted ticket is classified by the deployed model.

## Comparisons

**What to distinguish:** Inference is using an already trained model to produce predictions, scores or generated outputs for new inputs. It normally does not update the model’s trained weights. Do not treat a rule-based workflow, a statistical model and a generative model as interchangeable just because all can be used in an AI application.

## Common Mistakes

- Assuming that a successful demonstration proves reliable behavior on unseen inputs.
- Confusing a specific AI technique with the whole field of AI.
- Omitting evaluation, privacy and human oversight where the application requires them.

## Troubleshooting

If an AI application gives unexpected results, inspect the input data and its representation, confirm the selected method fits the task, compare predictions with a trusted test set, and identify whether failures arise from data, rules, model behavior or integration. Avoid changing prompts or parameters without measuring the effect.

## Interview Questions

### Q: What is inference?
> level: Basic | type: Definition | exp: Fresher

Inference is using an already trained model to produce predictions, scores or generated outputs for new inputs. It normally does not update the model’s trained weights.

### Q: Give a real example and explain what is evaluated.
> level: Intermediate | type: Conceptual | exp: 1–2 years

A newly submitted ticket is classified by the deployed model. Evaluate whether the result meets the defined task, and measure relevant error cases rather than only showing one successful output.

## Check Your Understanding

<details>
<summary><strong>Try it:</strong> Does inference normally update a trained model?</summary>

**Answer:** No. Standard inference uses fixed trained parameters to produce an output.

</details>

## Practice

1. Explain the definition in two or three sentences.
2. Identify the input, method and expected output in the example.
3. Describe one limitation or failure case and how you would test it.

## Summary

- Inference is using an already trained model to produce predictions, scores or generated outputs for new inputs. It normally does not update the model’s trained weights.
- A newly submitted ticket is classified by the deployed model.
