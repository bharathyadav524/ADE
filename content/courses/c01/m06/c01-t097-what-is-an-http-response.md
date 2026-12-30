---
id: c01-t097
title: What is an HTTP Response?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- web-api-fundamentals
- what-is-an-http-response
objectives:
- Define what is an http response in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t096
related:
- c01-t098
glossary:
- term: What is an HTTP Response
  definition: An HTTP response is the server's answer to a request.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is an HTTP Response?**

## Technical Definition

An HTTP response is the server's answer to a request.

## Detailed Explanation

The response contains a status code, headers and optionally a body.

**Important distinction:** A 200 response does not by itself prove the returned data is correct.

## Simple Explanation

Think about this example: A successful API call returns status 200 and JSON data. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A successful API call returns status 200 and JSON data. Understanding the mechanism helps explain why the system behaves this way: The response contains a status code, headers and optionally a body.

## How It Works Internally

1. **Identify the system or input.** A successful API call returns status 200 and JSON data.
2. **Understand the mechanism.** The response contains a status code, headers and optionally a body.
3. **Check the result and limitations.** A 200 response does not by itself prove the returned data is correct.

## Visual Explanation

This diagram shows how **What is an HTTP Response?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  R["HTTP response"] --> SL["Status line<br/>HTTP/1.1 200 OK"]
  R --> H["Headers<br/>Content-Type, Cache-Control"]
  R --> B["Body<br/>JSON, HTML, file"]
  SL --> C2["2xx success"]
  SL --> C3["3xx redirect"]
  SL --> C4["4xx client error<br/>400, 401, 403, 404"]
  SL --> C5["5xx server error<br/>500, 503"]
```

## Real-World Example

A successful API call returns status 200 and JSON data.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is an HTTP Response** | An HTTP response is the server's answer to a request. |
| **Important limitation or related concept** | A 200 response does not by itself prove the returned data is correct. |

## Common Mistakes

- A 200 response does not by itself prove the returned data is correct.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is an HTTP Response?
> level: Basic | type: Definition | exp: Fresher

An HTTP response is the server's answer to a request.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

The response contains a status code, headers and optionally a body.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

A 200 response does not by itself prove the returned data is correct. For example, A successful API call returns status 200 and JSON data.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: The response contains a status code, headers and optionally a body.
3. Describe why this example is useful: A successful API call returns status 200 and JSON data.

## Summary

- An HTTP response is the server's answer to a request.
- A 200 response does not by itself prove the returned data is correct.
