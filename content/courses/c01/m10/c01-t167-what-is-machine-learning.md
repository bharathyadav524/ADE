---
id: c01-t167
title: "What is Machine Learning?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [ai, machine-learning]
objectives:
  - "Define machine learning and its types."
  - "Explain training, testing and overfitting."
  - "Train a tiny model."
prerequisites: [c01-t166]
related: [c01-t168]
glossary:
  - term: "Machine learning"
    definition: "A subset of AI where algorithms learn patterns from data to make predictions or decisions without being explicitly programmed for each case."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Machine Learning?**

## Technical Definition

**Machine learning (ML)** is a subset of AI in which **algorithms learn patterns from data** to make **predictions or decisions** on new data without being explicitly programmed with rules. Main types: **supervised learning** (labelled examples → classification, regression), **unsupervised learning** (no labels → clustering, anomaly detection) and **reinforcement learning** (learning by reward). A model is **trained** on training data and **evaluated** on unseen test data to check it **generalizes** rather than **overfits**.

## Simple Explanation

Show a child many labelled pictures of mangoes and bananas; soon they identify new fruit on their own. ML does the same with data.

## Why It Matters

Demand forecasting, churn prediction, fraud detection and recommendations are ML. Data engineers prepare training data, build feature pipelines, avoid data leakage, and serve predictions in pipelines (Databricks MLflow, Azure ML).

## How It Works Internally

1. Collect labelled data and define features (inputs) and the target.
2. Split into **training** and **test** sets.
3. The algorithm adjusts model parameters to minimize error on training data.
4. Evaluate on test data (accuracy, RMSE, precision/recall).
5. Deploy, then monitor for **drift** and retrain.

## Visual Explanation

![The ML workflow](images/courses/c01/ml-workflow.svg "The ML workflow")

## Practical Implementation

Try it yourself:

```python
experience = [1, 2, 3, 4, 5, 6, 7, 8]
salary     = [3.1, 4.0, 5.2, 5.9, 7.1, 8.0, 8.8, 10.1]     # lakhs per year (sample data)

train_x, train_y = experience[:6], salary[:6]
test_x, test_y = experience[6:], salary[6:]

n = len(train_x)
mx, my = sum(train_x) / n, sum(train_y) / n
slope = sum((x - mx) * (y - my) for x, y in zip(train_x, train_y)) / sum((x - mx) ** 2 for x in train_x)
intercept = my - slope * mx
print(f"Learned model: salary = {slope:.2f} * years + {intercept:.2f}")

for x, y in zip(test_x, test_y):
    pred = slope * x + intercept
    print(f"{x} yrs -> predicted {pred:.2f}, actual {y}, error {abs(pred - y):.2f}")
```

## Expected Output

```output
Learned model: salary = 0.99 * years + 2.10
7 yrs -> predicted 9.00, actual 8.8, error 0.20
8 yrs -> predicted 9.99, actual 10.1, error 0.11
```

The model learned its formula from six training examples and was tested on two unseen ones — small errors mean it generalizes. Sample numbers are illustrative, not real salary data.

## Comparisons

| Supervised | Unsupervised | Reinforcement |
|---|---|---|
| Labelled data | No labels | Rewards from environment |
| Predict a known target | Find structure | Learn actions |
| Churn, price, fraud | Customer segments, anomalies | Robotics, game play |

## Common Mistakes

- Evaluating on training data (looks perfect, fails in real use).
- Data leakage: using information not available at prediction time.
- Ignoring class imbalance (99% accuracy predicting "no fraud" always).

## Interview Questions

### Q: What is machine learning?
> level: Basic | type: Definition | exp: Fresher

A subset of AI where algorithms learn patterns from data to make predictions or decisions on new data without explicit rules for each case.

### Q: What is overfitting and how do you prevent it?
> level: Intermediate | type: Conceptual | exp: 1–2 years

When a model memorizes training data noise and performs poorly on new data. Prevent with more/representative data, simpler models, regularization, cross-validation, early stopping and proper train/validation/test splits.

### Q: What is data leakage?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

When training data contains information that would not be available at prediction time (e.g., a "refund issued" column when predicting refunds, or random splits for time series). It gives unrealistically good test scores and fails in production.

## Practice

1. Predict the salary for 10 years with the learned model.
2. Classify three business problems as supervised or unsupervised.

## Summary

- ML = **learn patterns from data, predict on new data**.
- Supervised, unsupervised, reinforcement.
- Train/test split; avoid overfitting and leakage.
