---
id: c01-t090
title: "What is Frontend?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [web, frontend]
objectives:
  - "Define frontend development."
  - "Explain HTML, CSS and JavaScript roles."
  - "Know how the frontend talks to APIs."
prerequisites: [c01-t089]
related: [c01-t091]
glossary:
  - term: "Frontend"
    definition: "The client-side part of an application that users see and interact with, built with HTML, CSS and JavaScript."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Frontend?**

## Technical Definition

The **frontend** is the **client-side** part of an application — the user interface that runs in the browser or app. It is built with **HTML** (structure), **CSS** (presentation) and **JavaScript/TypeScript** (behaviour), often using frameworks such as **React**, Angular or Vue. It renders data, handles user input and calls **backend APIs**.

## Simple Explanation

The frontend is the shop floor customers see: displays, buttons, forms. The backend is the stockroom and office behind it.

## Why It Matters

Dashboards (Power BI embedded, custom React portals like this ADE site) are frontends over data. Data engineers often provide the APIs and tables these frontends depend on, so understanding what the frontend needs (fast, paginated, well-shaped JSON) helps design better data products.

## How It Works Internally

1. Browser downloads HTML and builds the **DOM** tree.
2. CSS rules are applied for layout and style.
3. JavaScript runs, attaches event handlers and calls APIs with `fetch()`.
4. Data returned as JSON updates the DOM.
5. Build tools (Vite) bundle and optimize files for production.

## Visual Explanation

![The frontend runs in the browser](images/courses/c01/three-tier-web.svg "The frontend runs in the browser")

## Practical Implementation

Try it yourself:

```python
import json

api_response = json.loads('[{"course": "C01", "lessons": 170}, {"course": "C02", "lessons": 60}]')

rows = "".join(f"<tr><td>{c['course']}</td><td>{c['lessons']}</td></tr>" for c in api_response)
html = f"<table><tr><th>Course</th><th>Lessons</th></tr>{rows}</table>"
print(html)
```

## Expected Output

```output
<table><tr><th>Course</th><th>Lessons</th></tr><tr><td>C01</td><td>170</td></tr><tr><td>C02</td><td>60</td></tr></table>
```

This is what frontend code does after `fetch()`: turn JSON from an API into HTML the user sees. In the browser JavaScript/React does it; Python just illustrates the idea.

## Comparisons

| Frontend | Backend |
|---|---|
| Runs in the browser | Runs on servers |
| UI, layout, user input | Logic, security, data |
| HTML, CSS, JS, React | Python, Java, C#, SQL |
| Code visible to users | Code hidden from users |

## Common Mistakes

- Putting secrets or business rules only in frontend code — anyone can read it.
- Fetching thousands of rows to the browser instead of paginating on the server.
- Not handling loading and error states.

## Interview Questions

### Q: What is frontend development?
> level: Basic | type: Definition | exp: Fresher

Building the client-side user interface that runs in the browser using HTML, CSS and JavaScript (often React/Angular), which displays data and calls backend APIs.

### Q: What are the roles of HTML, CSS and JavaScript?
> level: Basic | type: Conceptual | exp: Fresher

HTML defines structure and content, CSS controls appearance and layout, JavaScript adds behaviour and interactivity, including calling APIs.

### Q: Why must validation also happen on the backend?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Frontend code runs on the user's machine and can be bypassed or modified, and APIs can be called directly. Only backend validation is trustworthy; frontend validation is for user experience.

## Practice

1. Inspect this portal with DevTools and find the API/data files it loads.
2. Change a CSS colour in DevTools and watch the page update.

## Summary

- Frontend = **what users see and use**.
- HTML structure, CSS style, JS behaviour.
- Calls backend APIs; never holds secrets.
