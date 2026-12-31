---
id: c01-t087
title: "What is a Web Application?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [web, web-application]
objectives:
  - "Define a web application."
  - "Describe its tiers."
  - "Compare SPA and server-rendered apps."
prerequisites: [c01-t086]
related: [c01-t088]
glossary:
  - term: "Web application"
    definition: "Software accessed through a browser that runs logic on the client and server and works with data per user."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Web Application?**

## Technical Definition

A **web application** is software that users access through a **browser** and that performs **interactive tasks** — login, forms, searches, dashboards, transactions — by running **frontend code** in the browser and **backend code** on servers that use **databases** and APIs. Common architectures: **server-rendered** (HTML built on the server) and **Single-Page Applications (SPAs)** (React/Angular calling JSON APIs).

## Simple Explanation

A website shows you information; a web application lets you do things — transfer money, book tickets, submit leave, run a pipeline.

## Why It Matters

Data engineers build and support web apps around data: admin portals, data-quality dashboards, self-service ingestion forms, and the Azure portal/Databricks UI they use daily. Most such apps are SPAs calling REST APIs backed by databases.

## How It Works Internally

1. The browser loads the frontend (HTML/CSS/JS bundle).
2. User actions trigger API requests to the backend.
3. The backend authenticates the user, applies business rules and reads/writes the database.
4. It returns JSON (SPA) or HTML (server-rendered).
5. The frontend updates the page.

## Visual Explanation

![Typical web application tiers](images/courses/c01/three-tier-web.svg "Typical web application tiers")

## Practical Implementation

Try it yourself:

```python
users = {"asha": {"role": "analyst"}, "ravi": {"role": "admin"}}
orders = [{"id": 1, "owner": "asha", "amount": 500}, {"id": 2, "owner": "ravi", "amount": 900}]

def api_get_orders(user):
    if user not in users:
        return 401, {"error": "login required"}
    data = orders if users[user]["role"] == "admin" else [o for o in orders if o["owner"] == user]
    return 200, data

for u in ["asha", "ravi", "guest"]:
    print(u, "->", *api_get_orders(u))
```

## Expected Output

```output
asha -> 200 [{'id': 1, 'owner': 'asha', 'amount': 500}]
ravi -> 200 [{'id': 1, 'owner': 'asha', 'amount': 500}, {'id': 2, 'owner': 'ravi', 'amount': 900}]
guest -> 401 {'error': 'login required'}
```

The same backend endpoint returns different data per user — the defining feature of a web application compared to a static site.

## Comparisons

| Server-rendered app | Single-Page App (SPA) |
|---|---|
| Server returns full HTML pages | Browser loads JS once, then calls JSON APIs |
| Simpler SEO and first load | Smooth, app-like experience |
| Django, ASP.NET MVC | React, Angular, Vue |

## Common Mistakes

- Trusting validation done only in the browser — always validate on the server.
- Letting the frontend call the database directly.
- Building heavy reports in the app instead of a proper analytical store.

## Interview Questions

### Q: What is a web application?
> level: Basic | type: Definition | exp: Fresher

Interactive software accessed through a browser, combining frontend code, backend logic and a database to let users perform tasks.

### Q: What is the difference between a website and a web application?
> level: Basic | type: Comparison | exp: Fresher

A website mainly delivers content to read and is often static. A web application is interactive, user-specific and runs server-side logic with data, like online banking.

### Q: What is a Single-Page Application?
> level: Intermediate | type: Conceptual | exp: 1–2 years

A web app that loads one HTML page and a JavaScript bundle, then updates the view dynamically by calling APIs instead of loading new pages from the server. Examples: Gmail, Azure portal.

## Practice

1. List three web apps you use daily and their main backend tasks.
2. Open DevTools on a SPA and watch the JSON API calls.

## Summary

- Web app = **interactive software in the browser**.
- Frontend + backend + database.
- Validate on the server; SPAs call JSON APIs.
