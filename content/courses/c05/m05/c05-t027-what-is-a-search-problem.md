---
id: c05-t027
title: "What is a search problem?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [artificial-intelligence, what-is-a-search-problem]
objectives:
  - Explain the concept accurately in an interview.
  - Connect it to a concrete real-world example.
prerequisites: [c05-t026]
related: [c05-t028]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific course-wide draft pending full editorial and visual review.
---

## Interview Question

**What is a search problem?**

## Technical Definition

A search problem defines states, possible actions, a start state and a goal condition; an algorithm explores state transitions to find a solution. The state space and costs determine which algorithm is suitable.

## Detailed Explanation

A search problem defines states, possible actions, a start state and a goal condition; an algorithm explores state transitions to find a solution. The state space and costs determine which algorithm is suitable.

**Concrete application:** Find a route through a grid of rooms to reach an exit. The important technical question is what the system receives as input, what representation or rules it uses, and what output can be evaluated. Different AI methods solve different tasks; a model's claims must be checked against actual test results.

## Simple Explanation

Think of the situation: **Find a route through a grid of rooms to reach an exit.** The system has a particular job, not unlimited intelligence. The definition explains what kind of system or technique is being used, and the example shows the result a person would see.

## Why It Matters

A search problem defines states, possible actions, a start state and a goal condition; an algorithm explores state transitions to find a solution. The state space and costs determine which algorithm is suitable. This distinction helps engineers select an appropriate method, collect relevant data and evaluate results instead of assuming every problem needs a large neural model.

## How It Works Internally

1. **Define the task.** Decide what input arrives and what a successful output means in this example: Find a route through a grid of rooms to reach an exit.
2. **Choose the representation or method.** A search problem defines states, possible actions, a start state and a goal condition; an algorithm explores state transitions to find a solution. The state space and costs determine which algorithm is suitable.
3. **Process the input.** Apply the defined rules, learned parameters or search procedure, depending on the concept.
4. **Evaluate the result.** Check accuracy, failure cases, safety and suitability for the task.

## Visual Explanation

Concept map for **What is a search problem?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Artificial Intelligence Fundamentals<br/>module: AI Search & Reasoning"] --> T(["What is a search problem?"])
  T --> D["What it is<br/>A search problem defines states,<br/>possible actions, a start state<br/>and a goal condition, an algorithm<br/>explores state ..."]
  T --> W["Why it matters<br/>A search problem defines states,<br/>possible actions, a start state<br/>and a goal condition, an algorithm<br/>..."]
  D --> E["Real example<br/>Find a route through a grid of<br/>rooms to reach an exit."]
  D --> M["Watch out<br/>Assuming that a successful<br/>demonstration proves reliable<br/>behavior on unseen inputs."]
```

## Real-World Example

Find a route through a grid of rooms to reach an exit.

## Comparisons

**What to distinguish:** A search problem defines states, possible actions, a start state and a goal condition; an algorithm explores state transitions to find a solution. The state space and costs determine which algorithm is suitable. Do not treat a rule-based workflow, a statistical model and a generative model as interchangeable just because all can be used in an AI application.

## Practical Implementation

The following is a **small educational illustration**, not a trained AI model or production system.

```python
states = ["Start", "Room A", "Exit"]
print(" -> ".join(states))
```

## Expected Output

```text
Start -> Room A -> Exit
```

The output was verified by executing the Python example.

## Common Mistakes

- Assuming that a successful demonstration proves reliable behavior on unseen inputs.
- Confusing a specific AI technique with the whole field of AI.
- Omitting evaluation, privacy and human oversight where the application requires them.

## Troubleshooting

If an AI application gives unexpected results, inspect the input data and its representation, confirm the selected method fits the task, compare predictions with a trusted test set, and identify whether failures arise from data, rules, model behavior or integration. Avoid changing prompts or parameters without measuring the effect.

## Interview Questions

### Q: What is a search problem?
> level: Basic | type: Definition | exp: Fresher

A search problem defines states, possible actions, a start state and a goal condition; an algorithm explores state transitions to find a solution. The state space and costs determine which algorithm is suitable.

### Q: Give a real example and explain what is evaluated.
> level: Intermediate | type: Conceptual | exp: 1–2 years

Find a route through a grid of rooms to reach an exit. Evaluate whether the result meets the defined task, and measure relevant error cases rather than only showing one successful output.

## Check Your Understanding

<details>
<summary><strong>Try it:</strong> In one sentence, what does “What is a search problem?” mean?</summary>

**Answer:** A search problem defines states, possible actions, a start state and a goal condition; an algorithm explores state transitions to find a solution. The state space and costs determine which algorithm is suitable.

</details>

## Practice

1. Explain the definition in two or three sentences.
2. Identify the input, method and expected output in the example.
3. Describe one limitation or failure case and how you would test it.

## Summary

- A search problem defines states, possible actions, a start state and a goal condition; an algorithm explores state transitions to find a solution. The state space and costs determine which algorithm is suitable.
- Find a route through a grid of rooms to reach an exit.
