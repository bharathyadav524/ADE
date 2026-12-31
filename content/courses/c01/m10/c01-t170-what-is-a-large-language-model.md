---
id: c01-t170
title: "What is a Large Language Model?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [ai, llm, generative-ai]
objectives:
  - "Define a large language model."
  - "Explain tokens, transformers, training and context window."
  - "Know limitations and how to use LLMs safely."
prerequisites: [c01-t169]
related: [c01-t169]
glossary:
  - term: "Large language model"
    definition: "A very large transformer-based neural network trained on huge text data to understand and generate language by predicting the next token."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Large Language Model?**

## Technical Definition

A **large language model (LLM)** is a **very large deep-learning model, based on the Transformer architecture, trained on massive amounts of text** to **predict the next token** in a sequence; from this objective it learns grammar, facts and reasoning patterns, enabling it to answer questions, summarize, translate and write code. Key concepts: **tokens** (word pieces), **parameters** (billions of learned weights), **context window** (how many tokens it can consider), **pre-training** then **fine-tuning/alignment** (e.g. instruction tuning, RLHF), **temperature** (randomness), and **embeddings**. Examples: GPT-4-class models, Claude, Llama, Mistral; accessed in Azure via Azure OpenAI / AI Foundry.

## Simple Explanation

An LLM is an extremely well-read autocomplete. It has read a huge library and, given your text, keeps predicting the most suitable next word piece — which turns into full answers.

## Why It Matters

LLMs are used to generate SQL, document pipelines, summarize logs, classify tickets and power chat over company data. Data engineers integrate LLM APIs into pipelines, manage token costs, and build grounding data so answers are accurate.

## How It Works Internally

1. Text is split into **tokens** and converted to vectors (embeddings).
2. **Transformer** layers use **self-attention** to weigh how every token relates to every other token in the context.
3. The final layer outputs a probability for each possible next token.
4. A token is chosen (influenced by temperature), appended, and the process repeats.
5. Pre-training on huge corpora, then instruction tuning and alignment make it helpful and safer.

## Visual Explanation

![Next-token prediction loop](images/courses/c01/llm-next-token.svg "Next-token prediction loop")

## Practical Implementation

Try it yourself:

```python
from collections import Counter, defaultdict

corpus = ("data engineers build reliable pipelines . data engineers build data platforms . "
          "data engineers monitor reliable pipelines .").split()

next_counts = defaultdict(Counter)
for a, b in zip(corpus, corpus[1:]):
    next_counts[a][b] += 1                    # "training": learn which token follows which

def generate(start, n=5):
    out = [start]
    for _ in range(n):
        options = next_counts[out[-1]]
        if not options: break
        out.append(options.most_common(1)[0][0])   # greedy: highest probability
    return " ".join(out)

probs = {w: c / sum(next_counts["build"].values()) for w, c in next_counts["build"].items()}
print("P(next | 'build'):", probs)
print("Generated:", generate("data"))
```

## Expected Output

```output
P(next | 'build'): {'reliable': 0.5, 'data': 0.5}
Generated: data engineers build reliable pipelines .
```

A toy bigram model learns which word follows which and generates text one token at a time. Real LLMs use transformers with billions of parameters and look at the whole context window, not just the previous word.

## Comparisons

| Term | Meaning |
|---|---|
| Token | Piece of text (roughly ¾ of an English word on average) |
| Parameters | Learned weights (billions) |
| Context window | Max tokens of input + output considered |
| Temperature | Higher = more random/creative output |
| Fine-tuning | Further training on specific data/tasks |
| Hallucination | Fluent but false output |

## Common Mistakes

- Treating LLM output as facts without grounding or checks.
- Putting secrets or personal data into prompts without approval.
- Ignoring token limits and costs in pipelines.

## Interview Questions

### Q: What is a large language model?
> level: Basic | type: Definition | exp: Fresher

A very large Transformer-based neural network trained on huge text corpora to predict the next token, which lets it understand and generate human-like language for many tasks.

### Q: What is a token and a context window?
> level: Basic | type: Conceptual | exp: Fresher

A token is a unit of text the model processes — a word or word piece. The context window is the maximum number of tokens (prompt plus response) the model can consider at once.

### Q: Why do LLMs hallucinate and how do you reduce it?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

They generate statistically likely text, not verified facts, and may lack current or private knowledge. Reduce with RAG grounding on trusted data, clear instructions to answer only from context, lower temperature, citations, validation of structured outputs and human review for critical use.

## Practice

1. Generate starting from "engineers" and explain the output.
2. Estimate tokens for a 1,500-word document (≈ 2,000 tokens).

## Summary

- LLM = **Transformer predicting next tokens at huge scale**.
- Tokens, parameters, context window, temperature.
- Ground, verify and protect data when using LLMs.
