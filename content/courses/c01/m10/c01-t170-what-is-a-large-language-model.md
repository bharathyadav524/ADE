---
id: c01-t170
title: "What is a Large Language Model?"
status: published
sample: false
difficulty: Beginner
version: 1.0.0
updated: 2026-12-09
tags: [ai, llm, transformer, tokens, embeddings, inference, language-model]
objectives:
  - Define an LLM and distinguish training from inference.
  - Follow a prompt through tokenization, embeddings, model layers and output.
  - Explain the difference between an LLM and a RAG application.
prerequisites: [c01-t166, c01-t167, c01-t168, c01-t169]
related: [c01-t169, c01-t166]
glossary:
  - term: Token
    definition: A unit of text represented by a tokenizer, often a word part or punctuation symbol.
  - term: Embedding
    definition: A numerical vector representing a token or other item for neural processing.
  - term: Inference
    definition: Using a trained model to generate predictions or outputs from new inputs.
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Rewritten with detailed internal flow, architecture diagram and interview scenarios.
---

## Interview Question

**What is a Large Language Model (LLM), and how does it generate an answer?**

## Technical Definition

A **large language model (LLM)** is a neural network trained on extensive text and other relevant data to model patterns in sequences of tokens. Many modern LLMs use a **Transformer** architecture. During inference, an LLM processes input tokens and predicts a probability distribution for the next token; a decoding strategy selects a token, appends it to the sequence, and repeats until a stopping condition is met.

## Simple Explanation

Imagine a learner who has studied many books and examples. When you ask a question, the learner uses learned patterns to continue the conversation. An LLM works differently from a person, but the simple idea is useful: it uses patterns learned during training to produce text one small piece at a time.

An LLM does **not automatically search the internet**, open your company's SharePoint files or verify every claim. Those capabilities require connected tools or additional application components.

## Why It Matters

LLMs power chatbots, summarizers, code assistants, document extraction and AI agents. Understanding their internal flow helps you choose models, estimate cost, recognize hallucinations, design prompts and decide when a system needs retrieval or tools.

## How It Works Internally

1. **Prompt arrives.** The application sends a sequence of messages, instructions and user text to the model interface.
2. **Tokenization.** A tokenizer converts text into tokens and then token IDs. One token is not necessarily one word.
3. **Embeddings.** The model maps token IDs into vectors that its neural layers can process; positional information represents token order.
4. **Transformer processing.** Repeated layers combine information across the sequence using attention and feed-forward networks.
5. **Output scores.** The model produces logits, numerical scores for candidate next tokens. A softmax function can convert these to probabilities.
6. **Token selection.** Greedy decoding, sampling or another decoding strategy chooses a next token.
7. **Repeat.** The selected token becomes part of the context for the next prediction. The process continues until an end token, stop condition or length limit.
8. **Text output.** The generated token IDs are decoded into readable text and returned to the application.

## Components

| Component | Role |
|---|---|
| Tokenizer | Maps text to token IDs and back |
| Embedding layer | Converts token IDs into numerical vectors |
| Transformer blocks | Combine context using attention and neural transformations |
| Output head | Produces scores over candidate next tokens |
| Decoder | Chooses tokens according to generation settings |
| Application | Supplies prompts, tools, retrieval and user interface |

## Visual Explanation

This diagram shows how **What is a Large Language Model?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  P["prompt"] --> M["foundation model<br/>learned from huge data"]
  M --> T["text"]
  M --> I["image"]
  M --> C["code"]
  M --> A["audio"]
```

## Real-World Example

You ask: **"Explain a SQL JOIN in simple English."** The application sends the prompt to the LLM. The model tokenizes the text, processes the context through its neural layers, and generates an explanation token by token. If the question instead asks for a confidential internal database schema, the LLM cannot reliably know that schema unless the application supplies it through retrieval or a tool.

## Comparisons

| Technology | Main role | Important distinction |
|---|---|---|
| Traditional rule-based chatbot | Follows programmed rules | Does not generate from a trained language distribution |
| LLM | Generates text from learned patterns | May produce plausible but incorrect claims |
| RAG application | Retrieves documents and passes context to an LLM | Adds external knowledge without necessarily retraining the LLM |
| AI agent | Uses a model plus tools and a control loop | Can perform actions and retrieve information when authorized |

## Common Mistakes

- **"An LLM is a database."** It stores learned parameters, not a reliable row-by-row copy of all training facts.
- **"An LLM always tells the truth."** It predicts tokens and may hallucinate.
- **"One token equals one word."** Tokenizers often split words into pieces.
- **"The model searches the web automatically."** Retrieval requires an external tool or application integration.
- **"More parameters always means better answers."** Data quality, training, architecture and evaluation also matter.

## Troubleshooting

If a chatbot gives an unsupported answer:

1. Check the exact prompt and whether necessary information was provided.
2. Determine whether the question requires current or private data.
3. If so, connect a retrieval or tool workflow and verify its results.
4. Evaluate the response against a trusted reference, not only how fluent it sounds.
5. Log errors and measure accuracy, latency and cost across a test set.

## Interview Questions

### Q: What is an LLM?
> level: Basic | type: Definition | exp: Fresher

An LLM is a neural language model trained to model token sequences and generate or analyze text. Many modern LLMs use Transformer networks.

### Q: How does an LLM generate its next token?
> level: Intermediate | type: Internal working | exp: 1–2 years

It tokenizes the input, converts token IDs to vectors, processes them through neural layers, produces logits for possible next tokens, and selects a token using a decoding strategy.

### Q: Why can an LLM hallucinate even when the answer sounds confident?
> level: Advanced | type: Troubleshooting | exp: 3–4 years

The generation objective predicts plausible token sequences, not guaranteed factual correctness. Missing evidence, ambiguous prompts and model limitations can lead to unsupported output. Grounding, tool verification and evaluation reduce but do not eliminate the risk.

### Q: When would you use RAG instead of fine-tuning?
> level: Advanced | type: Architecture | exp: 4+ years

Use RAG when the system needs current, private or citable knowledge from external documents. Fine-tuning is more suitable for adapting behavior, output style or specialized task performance. They can also be combined.

## Practice

1. Draw the flow from prompt to generated text without looking at the diagram.
2. Explain what tokenization, embeddings, attention and decoding each do.
3. Describe why a chatbot answering questions about an updated HR policy might need RAG.

## Summary

- LLMs learn patterns in token sequences during training.
- Inference repeatedly predicts and selects the next token.
- Tokenization, embeddings, Transformer processing and decoding are distinct steps.
- External retrieval or tools are needed for reliable access to private or current information.
