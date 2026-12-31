---
id: c01-t166
title: "What is Artificial Intelligence?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [ai, artificial-intelligence]
objectives:
  - "Define artificial intelligence."
  - "Distinguish narrow and general AI, rule-based and learning systems."
  - "See where data engineering fits."
prerequisites: [c01-t165]
related: [c01-t167]
glossary:
  - term: "Artificial intelligence"
    definition: "The field of building computer systems that perform tasks normally requiring human intelligence."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Artificial Intelligence?**

## Technical Definition

**Artificial intelligence (AI)** is the field of computer science focused on building systems that perform tasks that normally require **human intelligence** — understanding language, recognizing images, reasoning, planning, making predictions and decisions. Approaches include **rule-based/symbolic systems** (explicit if-then rules) and **machine learning** (learning patterns from data), which includes deep learning and generative AI. Today's systems are **narrow AI** (specialized tasks); **artificial general intelligence** remains a research goal.

## Simple Explanation

AI is teaching computers to do "smart" things — like reading a cheque, suggesting the next song, or answering questions — either by giving them rules or by letting them learn from many examples.

## Why It Matters

AI systems are only as good as their data. Data engineers build the pipelines, feature tables, vector indexes and governance that AI and ML depend on, and increasingly integrate services like Azure OpenAI and Azure AI Search.

## How It Works Internally

1. Define the task (classify emails, forecast demand, answer questions).
2. Choose an approach: rules or learned models.
3. For ML, collect and prepare data, train a model, evaluate it.
4. Deploy the model in an application or pipeline.
5. Monitor quality, fairness and drift; improve over time.

## Visual Explanation

![AI and its subfields](images/courses/c01/ai-ml-dl.svg "AI and its subfields")

## Practical Implementation

Try it yourself:

```python
def rule_based_spam(subject):
    rules = ["free money", "lottery", "click now"]
    return any(r in subject.lower() for r in rules)

training = [("Win free money now", 1), ("Lottery winner", 1), ("Team meeting at 10", 0),
            ("Project update", 0), ("Claim your prize money", 1), ("Lunch plan", 0)]
spam_words = {w for s, y in training if y for w in s.lower().split()} - \
             {w for s, y in training if not y for w in s.lower().split()}

def learned_spam(subject):
    return sum(w in spam_words for w in subject.lower().split()) >= 1

for s in ["Free money inside", "Your prize is waiting", "Sprint review notes"]:
    print(f"{s:24} rules={rule_based_spam(s)!s:5} learned={learned_spam(s)}")
```

## Expected Output

```output
Free money inside        rules=True  learned=True
Your prize is waiting    rules=False learned=True
Sprint review notes      rules=False learned=False
```

The hand-written rules missed "Your prize is waiting"; the tiny learned word list caught it because "prize" appeared in spam examples. That is the core idea of machine learning — learning from data instead of writing every rule.

## Comparisons

| Rule-based AI | Machine learning |
|---|---|
| Humans write rules | Model learns patterns from data |
| Transparent, predictable | Handles complex patterns |
| Breaks on new cases | Needs good, representative data |
| Expert systems, validations | Fraud detection, vision, language |

## Common Mistakes

- Calling every automation "AI".
- Ignoring data quality and bias.
- Expecting AI output to be always correct without evaluation and human oversight.

## Interview Questions

### Q: What is artificial intelligence?
> level: Basic | type: Definition | exp: Fresher

The field of building computer systems that perform tasks requiring human intelligence, such as understanding language, recognizing images, reasoning and decision-making.

### Q: What is the difference between AI, ML and deep learning?
> level: Basic | type: Comparison | exp: Fresher

AI is the broad goal of intelligent machines. Machine learning is a subset where systems learn from data. Deep learning is a subset of ML using multi-layer neural networks; generative AI is a further subset that creates new content.

### Q: What is the role of a data engineer in AI projects?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Provide reliable, governed data: ingestion and cleaning pipelines, feature tables, training datasets with lineage, document chunking and embeddings for vector search, serving pipelines, and monitoring of data drift and quality.

## Practice

1. List three AI features in apps you use daily.
2. Identify which of them are rule-based vs learned.

## Summary

- AI = **machines doing intelligent tasks**.
- Rules vs learning from data.
- Data quality decides AI quality.
