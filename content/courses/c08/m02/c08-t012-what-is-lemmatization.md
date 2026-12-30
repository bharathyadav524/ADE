---
id: c08-t012
title: "What is lemmatization?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [nlp, what-is-lemmatization]
objectives:
  - Explain the concept in a short interview definition.
  - Apply it to a concrete language-processing problem.
prerequisites: [c08-t011]
related: [c08-t013]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is lemmatization?**

## Technical Definition

Lemmatization maps an inflected word to its dictionary base form using linguistic analysis, often considering part of speech.

## Detailed Explanation

Lemmatization maps an inflected word to its dictionary base form using linguistic analysis, often considering part of speech.

**Concrete application:** “running” may map to “run” when used as a verb. A complete system must also validate input language and encoding, evaluate errors on representative examples, and consider privacy when processing user text.

## Simple Explanation

Think about this example: “running” may map to “run” when used as a verb. The purpose is to turn human language into information that software can process, compare or generate. The definition tells you which operation is being performed.

## Why It Matters

Lemmatization maps an inflected word to its dictionary base form using linguistic analysis, often considering part of speech. This helps decide how to preprocess text, represent meaning and evaluate NLP behavior instead of treating all language tasks as identical.

## How It Works Internally

1. **Input:** Identify the source text and the desired result in this example: “running” may map to “run” when used as a verb.
2. **Representation:** Convert the relevant text into tokens, features or model inputs appropriate for the task.
3. **Processing:** Lemmatization maps an inflected word to its dictionary base form using linguistic analysis, often considering part of speech.
4. **Validation:** Check output correctness, ambiguity, language variation and failure cases on held-out examples.

## Visual Explanation

This diagram shows how **What is lemmatization?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  S["'The cats were running in Hyderabad'"] --> T["tokens"]
  T --> SW["stop words removed: cats, running, Hyderabad"]
  SW --> L["lemmas: cat, run, Hyderabad"]
  T --> POS["POS: DET NOUN AUX VERB ADP PROPN"]
  T --> NER["NER: Hyderabad = LOCATION"]
```

## Real-World Example

“running” may map to “run” when used as a verb.

## Common Mistakes

- Removing meaningful words such as negations during preprocessing.
- Treating lexical overlap as the same thing as semantic similarity.
- Evaluating only on training examples or ignoring language variation.

## Troubleshooting

If results are wrong, inspect raw text, encoding, token boundaries, label quality, model input format and representative error cases. Compare against a simple baseline and verify whether the task requires lexical matching, context-sensitive representation or generation.

## Interview Questions

### Q: What is lemmatization?
> level: Basic | type: Definition | exp: Fresher

Lemmatization maps an inflected word to its dictionary base form using linguistic analysis, often considering part of speech.

### Q: Give a practical example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

“running” may map to “run” when used as a verb.

## Check Your Understanding

<details>
<summary>What does what is lemmatization mean?</summary>

**Answer:** Lemmatization maps an inflected word to its dictionary base form using linguistic analysis, often considering part of speech.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify the input and expected output in the example.
3. Describe a failure case and how to evaluate it.

## Summary

- Lemmatization maps an inflected word to its dictionary base form using linguistic analysis, often considering part of speech.
- “running” may map to “run” when used as a verb.
