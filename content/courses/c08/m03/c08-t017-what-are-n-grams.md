---
id: c08-t017
title: "What are n-grams?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [nlp, what-are-n-grams]
objectives:
  - Explain the concept in a short interview definition.
  - Apply it to a concrete language-processing problem.
prerequisites: [c08-t016]
related: [c08-t018]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific draft; detailed independent review pending.
---

## Interview Question

**What are n-grams?**

## Technical Definition

An n-gram is a contiguous sequence of n tokens; unigrams, bigrams and trigrams use one, two and three tokens respectively.

## Detailed Explanation

An n-gram is a contiguous sequence of n tokens; unigrams, bigrams and trigrams use one, two and three tokens respectively.

**Concrete application:** “password reset failed” contains bigrams “password reset” and “reset failed”. A complete system must also validate input language and encoding, evaluate errors on representative examples, and consider privacy when processing user text.

## Simple Explanation

Think about this example: “password reset failed” contains bigrams “password reset” and “reset failed”. The purpose is to turn human language into information that software can process, compare or generate. The definition tells you which operation is being performed.

## Why It Matters

An n-gram is a contiguous sequence of n tokens; unigrams, bigrams and trigrams use one, two and three tokens respectively. This helps decide how to preprocess text, represent meaning and evaluate NLP behavior instead of treating all language tasks as identical.

## How It Works Internally

1. **Input:** Identify the source text and the desired result in this example: “password reset failed” contains bigrams “password reset” and “reset failed”.
2. **Representation:** Convert the relevant text into tokens, features or model inputs appropriate for the task.
3. **Processing:** An n-gram is a contiguous sequence of n tokens; unigrams, bigrams and trigrams use one, two and three tokens respectively.
4. **Validation:** Check output correctness, ambiguity, language variation and failure cases on held-out examples.

## Visual Explanation

Concept map for **What are n-grams?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Natural Language Processing<br/>module: Text Representation"] --> T(["What are n-grams?"])
  T --> D["What it is<br/>An n-gram is a contiguous sequence<br/>of n tokens, unigrams, bigrams and<br/>trigrams use one, two and three<br/>tokens ..."]
  T --> W["Why it matters<br/>An n-gram is a contiguous sequence<br/>of n tokens, unigrams, bigrams and<br/>trigrams use one, two and ..."]
  D --> E["Real example<br/>“password reset failed” contains<br/>bigrams “password reset” and<br/>“reset failed”."]
  D --> M["Watch out<br/>Removing meaningful words such as<br/>negations during preprocessing."]
```

## Real-World Example

“password reset failed” contains bigrams “password reset” and “reset failed”.

## Practical Implementation

This is a small educational illustration, not a trained production model.

```python
tokens="password reset failed".split()
print(list(zip(tokens,tokens[1:])))
```

## Expected Output

```text
[('password', 'reset'), ('reset', 'failed')]
```

The output was produced by executing the Python example.

## Common Mistakes

- Removing meaningful words such as negations during preprocessing.
- Treating lexical overlap as the same thing as semantic similarity.
- Evaluating only on training examples or ignoring language variation.

## Troubleshooting

If results are wrong, inspect raw text, encoding, token boundaries, label quality, model input format and representative error cases. Compare against a simple baseline and verify whether the task requires lexical matching, context-sensitive representation or generation.

## Interview Questions

### Q: What are n-grams?
> level: Basic | type: Definition | exp: Fresher

An n-gram is a contiguous sequence of n tokens; unigrams, bigrams and trigrams use one, two and three tokens respectively.

### Q: Give a practical example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

“password reset failed” contains bigrams “password reset” and “reset failed”.

## Check Your Understanding

<details>
<summary>What does what are n-grams mean?</summary>

**Answer:** An n-gram is a contiguous sequence of n tokens; unigrams, bigrams and trigrams use one, two and three tokens respectively.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify the input and expected output in the example.
3. Describe a failure case and how to evaluate it.

## Summary

- An n-gram is a contiguous sequence of n tokens; unigrams, bigrams and trigrams use one, two and three tokens respectively.
- “password reset failed” contains bigrams “password reset” and “reset failed”.
