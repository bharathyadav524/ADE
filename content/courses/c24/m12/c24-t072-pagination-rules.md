---
id: c24-t072
title: "Pagination rules"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, pagination-rules]
objectives:
  - "'Pagination rules' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t071]
related: [c24-t071]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Pagination rules**

## Short Interview Definition

Pagination rules tell the REST connector how to request the next page until no more data.

## Technical Definition

Rules keys: AbsoluteUrl (next link from body/header, e.g., `$.next`), QueryParameters.x / Headers.x (with values from body or a range `RANGE:0:10000:100`), EndCondition (e.g., `$.data` Empty, NonExist, Const), MaxRequestNumber. Supported patterns: next URL, offset/page number ranges, cursor tokens.

## Detailed Explanation

Know the API style first: next link, page number, offset, or cursor.

## Simple Explanation

Turning pages of a book until the last page.

## Why It Matters

Tricky configuration often asked.

## How It Works Internally

1. Identify API paging type.
2. Set rule.
3. Set end condition.
4. Test with small max requests.

## Visual Explanation

Concept map for **Pagination rules**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: REST API Integration"] --> T(["Pagination rules"])
  T --> D["What it is<br/>Rules keys: AbsoluteUrl (next link<br/>from body/header, e.g., $.next),<br/>QueryParameters.x / Headers.x<br/>(with values from ..."]
  T --> W["Why it matters<br/>Tricky configuration often asked."]
  D --> E["Real example<br/>Cursor API using<br/>$.meta.next_cursor in a<br/>QueryParameters rule."]
  D --> M["Watch out<br/>No end condition → endless calls."]
```

## Real-World Example

Cursor API using `$.meta.next_cursor` in a QueryParameters rule.

## Python Simulation and Verified Output

```python
pages = {1:[1,2], 2:[3,4], 3:[]}
page, rows = 1, []
while pages.get(page):
    rows += pages[page]; page += 1
print("rows:", rows, "| stopped at page", page)
```

```text
rows: [1, 2, 3, 4] | stopped at page 3
```

Executed locally with Python. It simulates the logic; it is not ADF code.

## Platform Syntax Reference

```json
"paginationRules": {
  "AbsoluteUrl": "$.next"
}
// or page-number style
"paginationRules": {
  "QueryParameters.page": "RANGE:1::1",
  "EndCondition:$.data": "Empty"
}
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- No end condition → endless calls.
- Wrong JSON path.

## Troubleshooting

Infinite paging → define EndCondition and MaxRequestNumber.

## Interview Questions

### Q: Pagination types supported?
> level: Advanced | type: Definition

Next URL, query parameter/header values, ranges, with end conditions.

### Q: API returns next link in body?
> level: Intermediate | type: Scenario-based

AbsoluteUrl = $.next.

### Q: Pipeline never ends?
> level: Advanced | type: Troubleshooting

Add EndCondition / MaxRequestNumber.

## Check Your Understanding

<details>
<summary>Rule for next-link APIs?</summary>

**Answer:** AbsoluteUrl.

</details>

## Practice

1. Configure page-number pagination with end condition.

## Summary

- Match API paging style.
- End condition.
- Test small.
