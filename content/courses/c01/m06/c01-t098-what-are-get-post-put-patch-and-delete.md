---
id: c01-t098
title: "What are GET, POST, PUT, PATCH, and DELETE?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [web, http, methods]
objectives:
  - "Explain each HTTP method."
  - "Understand safe and idempotent methods."
  - "Choose PUT vs PATCH correctly."
prerequisites: [c01-t097]
related: [c01-t099]
glossary:
  - term: "Idempotent"
    definition: "An operation that has the same effect whether it is performed once or many times."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What are GET, POST, PUT, PATCH, and DELETE?**

## Technical Definition

HTTP **methods** state the intended action on a resource: **GET** reads, **POST** creates (or triggers processing), **PUT** replaces a resource entirely (or creates it at a known URL), **PATCH** partially updates, and **DELETE** removes. **Safe** methods do not change state (GET, HEAD, OPTIONS). **Idempotent** methods produce the same result when repeated (GET, PUT, DELETE; POST and PATCH are not guaranteed to be).

## Simple Explanation

GET = read the file, POST = add a new file, PUT = replace the whole file, PATCH = correct one line, DELETE = throw the file away.

## Why It Matters

Idempotency matters for retries: retrying a timed-out PUT is safe; retrying a POST may create duplicates unless the API supports an **idempotency key**. Pipelines that write to APIs must choose methods carefully.

## How It Works Internally

1. The method is the first word of the request line.
2. Servers route by method + path.
3. GET parameters go in the URL; POST/PUT/PATCH send a body.
4. The response code reflects the action (201 for created, 204 for deleted).

## Visual Explanation

![Methods mapped to CRUD](images/courses/c01/rest-methods.svg "Methods mapped to CRUD")

## Practical Implementation

Try it yourself:

```python
store = {}

def put(id_, doc):   store[id_] = doc                     # replace whole
def patch(id_, chg): store[id_] = {**store[id_], **chg}   # merge part
created = []
def post(doc):       created.append(doc)                   # new each time

for _ in range(3):           # retry three times
    put(1, {"name": "Asha", "city": "HYD"})
    post({"name": "Asha"})
print("After 3x PUT :", store, "-> still 1 record (idempotent)")
print("After 3x POST:", len(created), "records (duplicates!)")

patch(1, {"city": "Pune"})
print("PATCH keeps other fields:", store[1])
put(1, {"city": "Chennai"})
print("PUT replaces everything:", store[1])
```

## Expected Output

```output
After 3x PUT : {1: {'name': 'Asha', 'city': 'HYD'}} -> still 1 record (idempotent)
After 3x POST: 3 records (duplicates!)
PATCH keeps other fields: {'name': 'Asha', 'city': 'Pune'}
PUT replaces everything: {'city': 'Chennai'}
```

## Comparisons

| Method | Purpose | Safe | Idempotent | Body |
|---|---|---|---|---|
| GET | Read | Yes | Yes | No |
| POST | Create / action | No | No | Yes |
| PUT | Replace | No | Yes | Yes |
| PATCH | Partial update | No | Not guaranteed | Yes |
| DELETE | Remove | No | Yes | Usually no |

## Common Mistakes

- Using GET for actions that change data (crawlers/prefetch can trigger them).
- Using PUT with partial data and accidentally wiping other fields.
- Blindly retrying POST on timeouts.

## Interview Questions

### Q: What are GET, POST, PUT, PATCH and DELETE?
> level: Basic | type: Definition | exp: Fresher

HTTP methods: GET reads a resource, POST creates or triggers processing, PUT replaces a resource, PATCH partially updates it, and DELETE removes it.

### Q: What is the difference between PUT and PATCH?
> level: Intermediate | type: Comparison | exp: 1–2 years

PUT sends the complete representation and replaces the resource; missing fields are removed or reset. PATCH sends only the changes and keeps other fields. PUT is idempotent; PATCH is not guaranteed to be.

### Q: What does idempotent mean and why does it matter for retries?
> level: Intermediate | type: Conceptual | exp: 1–2 years

An idempotent operation has the same effect no matter how many times it is applied. Retrying GET/PUT/DELETE after a timeout is safe; retrying POST can create duplicates unless the API supports idempotency keys.

## Practice

1. Make the POST idempotent using an idempotency key.
2. Which method would you use to "mark a lesson complete"? Justify.

## Summary

- GET read · POST create · PUT replace · PATCH modify · DELETE remove.
- Safe vs idempotent.
- Retry idempotent calls safely.
