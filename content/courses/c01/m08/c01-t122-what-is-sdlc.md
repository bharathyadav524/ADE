---
id: c01-t122
title: "What is SDLC?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [software-engineering, sdlc]
objectives:
  - "Define SDLC and its phases."
  - "Compare Waterfall and iterative models."
  - "Map SDLC to a data project."
prerequisites: [c01-t121]
related: [c01-t123]
glossary:
  - term: "SDLC"
    definition: "Software Development Life Cycle: the structured set of phases used to plan, build, test, deploy and maintain software."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is SDLC?**

## Technical Definition

The **SDLC (Software Development Life Cycle)** is a **structured process** describing the phases software goes through: **planning/requirements, design, implementation, testing, deployment and maintenance**. Models define how these phases are arranged: **Waterfall** (sequential, once), **V-Model** (testing planned for each phase), **Iterative/Incremental**, **Spiral**, and **Agile** (short repeating cycles). DevOps extends it with continuous integration, delivery and operations.

## Simple Explanation

SDLC is the recipe for making software: decide what to cook, plan the recipe, cook, taste, serve, and improve next time.

## Why It Matters

Data platform projects follow an SDLC: requirements from business, design of sources/target model, building pipelines, testing data quality, deploying to production, and run/maintain with monitoring. Interviewers check if you understand where testing and deployment fit.

## How It Works Internally

1. **Requirements** — functional and non-functional (performance, security).
2. **Design** — architecture, data model, interfaces.
3. **Implementation** — coding and reviews.
4. **Testing** — unit, integration, system, user acceptance (UAT).
5. **Deployment** — release to production.
6. **Maintenance** — bug fixes, enhancements, monitoring.

## Visual Explanation

![SDLC phases](images/courses/c01/sdlc-phases.svg "SDLC phases")

## Practical Implementation

Try it yourself:

```python
phases = ["Requirements", "Design", "Build", "Test", "Deploy", "Maintain"]

def waterfall(phases):
    return " -> ".join(phases)

def agile(phases, sprints=3):
    return [f"Sprint {i}: " + " -> ".join(phases[1:5]) for i in range(1, sprints + 1)]

print("Waterfall:", waterfall(phases))
print("Agile (after initial requirements):")
for s in agile(phases):
    print("  ", s)
```

## Expected Output

```output
Waterfall: Requirements -> Design -> Build -> Test -> Deploy -> Maintain
Agile (after initial requirements):
   Sprint 1: Design -> Build -> Test -> Deploy
   Sprint 2: Design -> Build -> Test -> Deploy
   Sprint 3: Design -> Build -> Test -> Deploy
```

## Comparisons

| Waterfall | Agile |
|---|---|
| Sequential phases, done once | Short repeated iterations |
| Fixed requirements up front | Requirements evolve |
| Working software late | Working increment every sprint |
| Good for stable, regulated scope | Good for changing needs |

## Common Mistakes

- Skipping requirements and design for "speed".
- Testing only at the end, when defects are expensive.
- Treating deployment as the end — maintenance is often the longest phase.

## Interview Questions

### Q: What is SDLC?
> level: Basic | type: Definition | exp: Fresher

The Software Development Life Cycle: a structured process with phases — requirements, design, implementation, testing, deployment and maintenance — for building software.

### Q: What is the difference between Waterfall and Agile?
> level: Basic | type: Comparison | exp: Fresher

Waterfall runs phases sequentially once, with fixed requirements and late delivery. Agile delivers small working increments in short iterations, adapting to changing requirements with continuous feedback.

### Q: How does SDLC apply to building a data pipeline?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Requirements: sources, SLAs, rules. Design: architecture, model, error handling. Build: pipelines in Git. Test: unit tests, data-quality and reconciliation tests, UAT with business. Deploy: CI/CD to prod. Maintain: monitoring, alerts, fixes.

## Practice

1. Write one functional and one non-functional requirement for a dashboard.
2. Identify which SDLC model your team uses.

## Summary

- SDLC = **phases from idea to maintenance**.
- Waterfall vs Agile models.
- Test early; maintenance never ends.
