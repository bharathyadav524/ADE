---
id: c08-t030
title: "What is question answering?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [nlp, what-is-question-answering]
objectives:
  - Explain the concept in a short interview definition.
  - Apply it to a concrete language-processing problem.
prerequisites: [c08-t029]
related: [c08-t031]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is question answering?**

## Technical Definition

Question answering produces an answer to a question from provided context or learned knowledge; extractive systems select spans, while generative systems compose text.

## Detailed Explanation

Question answering produces an answer to a question from provided context or learned knowledge; extractive systems select spans, while generative systems compose text.

**Concrete application:** Answer “When was the outage resolved?” from an incident report. A complete system must also validate input language and encoding, evaluate errors on representative examples, and consider privacy when processing user text.

## Simple Explanation

Think about this example: Answer “When was the outage resolved?” from an incident report. The purpose is to turn human language into information that software can process, compare or generate. The definition tells you which operation is being performed.

## Why It Matters

Question answering produces an answer to a question from provided context or learned knowledge; extractive systems select spans, while generative systems compose text. This helps decide how to preprocess text, represent meaning and evaluate NLP behavior instead of treating all language tasks as identical.

## How It Works Internally

1. **Input:** Identify the source text and the desired result in this example: Answer “When was the outage resolved?” from an incident report.
2. **Representation:** Convert the relevant text into tokens, features or model inputs appropriate for the task.
3. **Processing:** Question answering produces an answer to a question from provided context or learned knowledge; extractive systems select spans, while generative systems compose text.
4. **Validation:** Check output correctness, ambiguity, language variation and failure cases on held-out examples.

## Visual Explanation

Concept map for **What is question answering?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Natural Language Processing<br/>module: Classic NLP Tasks"] --> T(["What is question answering?"])
  T --> D["What it is<br/>Question answering produces an<br/>answer to a question from provided<br/>context or learned knowledge,<br/>extractive systems ..."]
  T --> W["Why it matters<br/>Question answering produces an<br/>answer to a question from provided<br/>context or learned knowledge ..."]
  D --> E["Real example<br/>Answer “When was the outage<br/>resolved?” from an incident<br/>report."]
  D --> M["Watch out<br/>Removing meaningful words such as<br/>negations during preprocessing."]
```

## Real-World Example

Answer “When was the outage resolved?” from an incident report.

## Common Mistakes

- Removing meaningful words such as negations during preprocessing.
- Treating lexical overlap as the same thing as semantic similarity.
- Evaluating only on training examples or ignoring language variation.

## Troubleshooting

If results are wrong, inspect raw text, encoding, token boundaries, label quality, model input format and representative error cases. Compare against a simple baseline and verify whether the task requires lexical matching, context-sensitive representation or generation.

## Interview Questions

### Q: What is question answering?
> level: Basic | type: Definition | exp: Fresher

Question answering produces an answer to a question from provided context or learned knowledge; extractive systems select spans, while generative systems compose text.

### Q: Give a practical example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

Answer “When was the outage resolved?” from an incident report.

## Check Your Understanding

<details>
<summary>What does what is question answering mean?</summary>

**Answer:** Question answering produces an answer to a question from provided context or learned knowledge; extractive systems select spans, while generative systems compose text.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify the input and expected output in the example.
3. Describe a failure case and how to evaluate it.

## Summary

- Question answering produces an answer to a question from provided context or learned knowledge; extractive systems select spans, while generative systems compose text.
- Answer “When was the outage resolved?” from an incident report.
