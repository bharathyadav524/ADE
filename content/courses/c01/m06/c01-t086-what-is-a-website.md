---
id: c01-t086
title: "What is a Website?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [web, website]
objectives:
  - "Define a website and its parts."
  - "Distinguish static and dynamic sites."
  - "Explain how a site is hosted."
prerequisites: [c01-t085]
related: [c01-t087]
glossary:
  - term: "Website"
    definition: "A collection of related web pages and resources under one domain, served over HTTP(S) and viewed in a browser."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Website?**

## Technical Definition

A **website** is a collection of related **web pages** and resources (HTML, CSS, JavaScript, images) published under a **domain name** and served by a **web server** over HTTP(S). A **static** website serves the same pre-built files to every visitor; a **dynamic** website generates content per request using server-side code and data.

## Simple Explanation

A website is a shop window on the Internet: the domain is the shop address, pages are the shelves, and the web server is the shopkeeper handing pages to visitors.

## Why It Matters

This ADE learning portal is itself a static website built with Vite and hosted on **GitHub Pages**. Data teams publish documentation sites, data catalogs and dashboards the same way. Knowing static vs dynamic helps choose cheap, simple hosting.

## How It Works Internally

1. Pages are written as HTML (structure), CSS (style) and JavaScript (behaviour).
2. Files are built and uploaded to a host (GitHub Pages, Azure Static Web Apps, a VM with Nginx).
3. DNS points the domain to the host.
4. The browser requests `/` and the server returns `index.html`, then the browser requests linked CSS/JS/images.

## Visual Explanation

![Static vs dynamic sites](images/courses/c01/static-vs-dynamic.svg "Static vs dynamic sites")

## Practical Implementation

Try it yourself:

```python
from pathlib import Path
from html.parser import HTMLParser

site = Path("site"); site.mkdir(exist_ok=True)
(site / "index.html").write_text(
    '<html><head><link rel="stylesheet" href="style.css"></head>'
    '<body><h1>ADE</h1><a href="courses.html">Courses</a><img src="logo.svg"></body></html>')

class Links(HTMLParser):
    def handle_starttag(self, tag, attrs):
        for k, v in attrs:
            if k in ("href", "src"):
                print(f"<{tag}> needs another request -> {v}")

Links().feed((site / "index.html").read_text())
```

## Expected Output

```output
<link> needs another request -> style.css
<a> needs another request -> courses.html
<img> needs another request -> logo.svg
```

One page triggers further requests for every linked resource — that is how a browser assembles a website.

## Comparisons

| Website | Web application |
|---|---|
| Mostly content to read | Interactive tasks for users |
| Often static | Dynamic, user-specific |
| Blog, docs, portfolio | Banking, email, Azure portal |

## Common Mistakes

- Hard-coding absolute paths that break when the site is hosted under a sub-path (e.g. `/ADE/`).
- Uploading source files instead of the built output.
- Putting secrets in client-side JavaScript of a static site — everyone can read it.

## Interview Questions

### Q: What is a website?
> level: Basic | type: Definition | exp: Fresher

A collection of related web pages and resources under one domain, served by a web server over HTTP(S) and viewed in browsers.

### Q: What is the difference between a static and a dynamic website?
> level: Basic | type: Comparison | exp: Fresher

A static site serves the same pre-built files to all users with no server-side code. A dynamic site generates pages per request using server code and databases, enabling logins and personalized content.

### Q: How would you host a documentation site for a data team cheaply?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Build it as a static site (MkDocs, Docusaurus, Vite) from Markdown in Git, and deploy with CI to GitHub Pages or Azure Static Web Apps. Use access control (Static Web Apps auth or internal hosting) if content is not public.

## Practice

1. View the source of any web page (Ctrl+U) and find its CSS and JS links.
2. Create a two-page static site and link the pages.

## Summary

- Website = **pages + resources under a domain**.
- Static (same files) vs dynamic (generated).
- Static hosting is simple and cheap.
