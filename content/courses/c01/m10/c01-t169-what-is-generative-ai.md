---
id: c01-t169
title: "What is Generative AI?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [ai, generative-ai]
objectives:
  - "Define generative AI."
  - "Know model types and uses."
  - "Understand risks and grounding (RAG)."
prerequisites: [c01-t168]
related: [c01-t170]
glossary:
  - term: "Generative AI"
    definition: "AI that creates new content — text, images, code, audio — by learning patterns from large training data."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Generative AI?**

## Technical Definition

**Generative AI** is a category of AI that **creates new content** — text, images, code, audio, video — that resembles its training data, instead of only classifying or predicting. It is powered by **foundation models** such as **large language models** (GPT, Claude, Llama) and **diffusion models** (image generation). Users steer it with **prompts**; enterprises ground it on their own data with **Retrieval-Augmented Generation (RAG)** to improve accuracy. Risks include **hallucinations**, bias, data leakage and copyright concerns.

## Simple Explanation

Traditional AI answers "is this email spam?". Generative AI writes the email for you.

## Why It Matters

Copilots, chat assistants over company documents, SQL generation, and document summarization are GenAI. Data engineers build the RAG data layer: ingest documents, chunk text, create embeddings, load vector indexes (Azure AI Search), keep them fresh and secure.

## How It Works Internally

1. A foundation model is pre-trained on massive data to learn patterns.
2. A user prompt (plus system instructions and context) is sent to the model.
3. The model generates output step by step (tokens for text, denoising steps for images).
4. **RAG** retrieves relevant company documents and adds them to the prompt so answers cite real data.
5. Safety filters and human review reduce harmful or wrong outputs.

## Visual Explanation

![How text is generated](images/courses/c01/llm-next-token.svg "How text is generated")

## Practical Implementation

Try it yourself:

```python
docs = {
    "leave-policy": "Employees get 24 days of paid leave per year. Carry forward up to 10 days.",
    "wfh-policy": "Work from home is allowed 2 days per week with manager approval.",
    "expense-policy": "Submit travel expenses within 30 days with receipts.",
}

def retrieve(question, k=1):
    q = set(question.lower().replace("?", "").split())
    scored = sorted(docs.items(), key=lambda d: -len(q & set(d[1].lower().replace(".", "").split())))
    return scored[:k]

question = "How many days of leave can I carry forward?"
context = retrieve(question)
prompt = f"Answer only from the context.\nContext: {context[0][1]}\nQuestion: {question}"
print("Retrieved:", context[0][0])
print(prompt)
```

## Expected Output

```output
Retrieved: leave-policy
Answer only from the context.
Context: Employees get 24 days of paid leave per year. Carry forward up to 10 days.
Question: How many days of leave can I carry forward?
```

This is the "R" in RAG: find the relevant document and put it into the prompt. Real systems use embeddings and vector search instead of word overlap, then send the prompt to an LLM.

## Comparisons

| Traditional (discriminative) AI | Generative AI |
|---|---|
| Classifies/predicts | Creates new content |
| "Is this fraud?" | "Write a summary of this report" |
| Output: label/number | Output: text, image, code |
| Task-specific models | Foundation models + prompts |

## Common Mistakes

- Trusting outputs without verification (hallucinations).
- Sending confidential data to public tools without approval.
- Building RAG without access control — users must only retrieve documents they are allowed to see.

## Interview Questions

### Q: What is generative AI?
> level: Basic | type: Definition | exp: Fresher

AI that creates new content such as text, images, code or audio by learning patterns from large training data, typically using foundation models like LLMs and diffusion models.

### Q: What is RAG (Retrieval-Augmented Generation)?
> level: Intermediate | type: Architecture | exp: 1–2 years

A pattern where relevant documents are retrieved from a knowledge source (often a vector index) and added to the prompt, so the model answers using current, company-specific information and can cite sources, reducing hallucinations.

### Q: What does a data engineer build for a RAG solution?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Pipelines to ingest documents, extract and clean text, chunk it, generate embeddings, load them with metadata and permissions into a vector index (e.g., Azure AI Search), refresh incrementally when documents change, and monitor quality.

## Practice

1. Add a fourth policy and ask a question about it.
2. List two risks of GenAI in your workplace and a control for each.

## Summary

- GenAI = **creates new content**.
- Foundation models + prompts; RAG grounds answers in your data.
- Verify outputs; protect data.
