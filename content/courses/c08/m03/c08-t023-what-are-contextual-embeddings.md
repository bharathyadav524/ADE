---
id: c08-t023
title: "What are contextual embeddings?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [nlp, what-are-contextual-embeddings]
objectives:
  - Explain the concept in a short interview definition.
  - Apply it to a concrete language-processing problem.
prerequisites: [c08-t022]
related: [c08-t024]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft; detailed independent review pending.
---

## Interview Question

**What are contextual embeddings?**

## Technical Definition

Contextual embeddings represent a token differently depending on surrounding text, allowing a model to distinguish meanings of the same word.

## Detailed Explanation

Contextual embeddings represent a token differently depending on surrounding text, allowing a model to distinguish meanings of the same word.

**Concrete application:** “bank” in “bank account” differs from “bank of a river”. A complete system must also validate input language and encoding, evaluate errors on representative examples, and consider privacy when processing user text.

## Simple Explanation

Think about this example: “bank” in “bank account” differs from “bank of a river”. The purpose is to turn human language into information that software can process, compare or generate. The definition tells you which operation is being performed.

## Why It Matters

Contextual embeddings represent a token differently depending on surrounding text, allowing a model to distinguish meanings of the same word. This helps decide how to preprocess text, represent meaning and evaluate NLP behavior instead of treating all language tasks as identical.

## How It Works Internally

1. **Input:** Identify the source text and the desired result in this example: “bank” in “bank account” differs from “bank of a river”.
2. **Representation:** Convert the relevant text into tokens, features or model inputs appropriate for the task.
3. **Processing:** Contextual embeddings represent a token differently depending on surrounding text, allowing a model to distinguish meanings of the same word.
4. **Validation:** Check output correctness, ambiguity, language variation and failure cases on held-out examples.

## Visual Explanation

Concept map for **What are contextual embeddings?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Natural Language Processing<br/>module: Text Representation"] --> T(["What are contextual<br/>embeddings?"])
  T --> D["What it is<br/>Contextual embeddings represent a<br/>token differently depending on<br/>surrounding text, allowing a model<br/>to distinguish ..."]
  T --> W["Why it matters<br/>Contextual embeddings represent a<br/>token differently depending on<br/>surrounding text, allowing a model<br/>..."]
  D --> E["Real example<br/>“bank” in “bank account” differs<br/>from “bank of a river”."]
  D --> M["Watch out<br/>Removing meaningful words such as<br/>negations during preprocessing."]
```

## Real-World Example

“bank” in “bank account” differs from “bank of a river”.

## Common Mistakes

- Removing meaningful words such as negations during preprocessing.
- Treating lexical overlap as the same thing as semantic similarity.
- Evaluating only on training examples or ignoring language variation.

## Troubleshooting

If results are wrong, inspect raw text, encoding, token boundaries, label quality, model input format and representative error cases. Compare against a simple baseline and verify whether the task requires lexical matching, context-sensitive representation or generation.

## Interview Questions

### Q: What are contextual embeddings?
> level: Basic | type: Definition | exp: Fresher

Contextual embeddings represent a token differently depending on surrounding text, allowing a model to distinguish meanings of the same word.

### Q: Give a practical example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

“bank” in “bank account” differs from “bank of a river”.

## Check Your Understanding

<details>
<summary>What does what are contextual embeddings mean?</summary>

**Answer:** Contextual embeddings represent a token differently depending on surrounding text, allowing a model to distinguish meanings of the same word.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify the input and expected output in the example.
3. Describe a failure case and how to evaluate it.

## Summary

- Contextual embeddings represent a token differently depending on surrounding text, allowing a model to distinguish meanings of the same word.
- “bank” in “bank account” differs from “bank of a river”.
