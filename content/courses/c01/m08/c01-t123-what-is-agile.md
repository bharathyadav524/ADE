---
id: c01-t123
title: "What is Agile?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [software-engineering, agile, scrum]
objectives:
  - "Define Agile and its values."
  - "Explain Scrum roles, events and artifacts."
  - "Write a good user story."
prerequisites: [c01-t122]
related: [c01-t124]
glossary:
  - term: "Agile"
    definition: "An iterative approach to software delivery that values working software, collaboration and responding to change."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Agile?**

## Technical Definition

**Agile** is an **iterative, incremental approach** to building software, based on the **Agile Manifesto (2001)**: individuals and interactions, working software, customer collaboration and responding to change. Popular frameworks: **Scrum** (fixed-length **sprints**, roles Product Owner / Scrum Master / Developers, events planning, daily stand-up, review, retrospective) and **Kanban** (continuous flow with work-in-progress limits).

## Simple Explanation

Instead of building the whole house before showing it, you build one room at a time, show it every two weeks, and adjust the plan based on feedback.

## Why It Matters

Most data teams work in Scrum or Kanban with Jira/Azure Boards: user stories for new pipelines, bugs for failures, story points for estimation. Interviewers ask about your sprint process, ceremonies and how you handle changing requirements.

## How It Works Internally

1. The Product Owner maintains a prioritized **backlog** of user stories.
2. **Sprint planning** picks stories the team commits to.
3. **Daily stand-up** (15 min): progress, plan, blockers.
4. The team builds and tests a potentially shippable **increment**.
5. **Sprint review** demos it; **retrospective** improves the process.

## Visual Explanation

![A Scrum sprint](images/courses/c01/agile-sprint.svg "A Scrum sprint")

## Practical Implementation

Try it yourself:

```python
backlog = [
    {"story": "As an analyst I want daily sales in Delta so that dashboards refresh by 7 AM", "points": 5, "priority": 1},
    {"story": "As a manager I want failed-load alerts by email", "points": 3, "priority": 2},
    {"story": "As an engineer I want CI tests for pipelines", "points": 8, "priority": 3},
    {"story": "As a user I want dark mode", "points": 2, "priority": 4},
]
capacity = 10
sprint, used = [], 0
for item in sorted(backlog, key=lambda x: x["priority"]):
    if used + item["points"] <= capacity:
        sprint.append(item); used += item["points"]
print(f"Sprint holds {used}/{capacity} points:")
for s in sprint:
    print(" -", s["story"][:60] + "...")
```

## Expected Output

```output
Sprint holds 10/10 points:
 - As an analyst I want daily sales in Delta so that dashboards...
 - As a manager I want failed-load alerts by email...
 - As a user I want dark mode...
```

## Comparisons

| Scrum | Kanban |
|---|---|
| Fixed sprints (1–4 weeks) | Continuous flow |
| Defined roles and ceremonies | No required roles |
| Commit to sprint scope | Limit work in progress |
| Velocity per sprint | Cycle time / lead time |

## Common Mistakes

- "Agile" meaning no documentation or planning at all.
- Stories too big to finish in a sprint — split them.
- Stand-ups that become long status meetings.

## Interview Questions

### Q: What is Agile?
> level: Basic | type: Definition | exp: Fresher

An iterative, incremental approach to software delivery that values working software, collaboration and responding to change, delivering value in short cycles.

### Q: Explain the Scrum ceremonies.
> level: Intermediate | type: Conceptual | exp: 1–2 years

Sprint planning (select and plan work), daily stand-up (sync and blockers), sprint review (demo the increment to stakeholders), and retrospective (improve the team's process); backlog refinement keeps stories ready.

### Q: What makes a good user story?
> level: Intermediate | type: Conceptual | exp: 1–2 years

It follows "As a <role> I want <goal> so that <benefit>", is small enough for one sprint, has clear acceptance criteria and follows INVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable.

## Practice

1. Write a user story with acceptance criteria for "lesson search".
2. Change capacity to 13 and see which stories fit.

## Summary

- Agile = **small increments, feedback, adaptation**.
- Scrum: roles, sprints, ceremonies; Kanban: flow and WIP limits.
- Stories need acceptance criteria.
