---
id: c24-t074
title: "Web activity"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, web-activity]
objectives:
  - "'Web activity' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t073]
related: [c24-t071, c24-t078]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Web activity**

## Short Interview Definition

Web activity calls an HTTP endpoint (GET/POST/PUT/DELETE) from a pipeline and returns the response for later activities.

## Technical Definition

Settings: URL, method, headers, body, authentication (MI, service principal, basic...), connectVia IR. Response size limit (about 4 MB). Webhook activity waits for callback. Used for tokens, Logic App alerts, starting/stopping resources, calling Functions.

## Detailed Explanation

Not for bulk data; use Copy.

## Simple Explanation

A quick phone call to give or get a small message.

## Why It Matters

Used in alerts and orchestration.

## How It Works Internally

1. Set URL/method.
2. Add headers/body.
3. Auth.
4. Read output.

## Visual Explanation

Concept map for **Web activity**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: REST API Integration"] --> T(["Web activity"])
  T --> D["What it is<br/>Settings: URL, method, headers,<br/>body, authentication (MI, service<br/>principal, basic...), connectVia<br/>IR."]
  T --> W["Why it matters<br/>Used in alerts and orchestration."]
  D --> E["Real example<br/>Failure emails via Logic App with<br/>run link."]
  D --> M["Watch out<br/>Large responses."]
```

## Real-World Example

Failure emails via Logic App with run link.

## Platform Syntax Reference

```json
{ "name": "NotifyFailure", "type": "WebActivity",
  "typeProperties": { "url": "https://prod-00.centralindia.logic.azure.com/...", "method": "POST",
    "body": { "pipeline": "@{pipeline().Pipeline}", "runId": "@{pipeline().RunId}",
              "error": "@{activity('CopyOrders').error.message}" } } }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Large responses.
- Secrets in body logs.

## Troubleshooting

Timeout/4xx → test with Postman; check auth and IR network.

## Interview Questions

### Q: What is Web activity?
> level: Basic | type: Definition

Calls HTTP endpoints from a pipeline.

### Q: Web vs Webhook?
> level: Intermediate | type: Comparison

Webhook waits for a callback.

### Q: Send failure email?
> level: Intermediate | type: Scenario-based

Web activity to Logic App on failure path.

## Check Your Understanding

<details>
<summary>Bulk data via Web?</summary>

**Answer:** No, use Copy.

</details>

## Practice

1. Send a Logic App alert.

## Summary

- HTTP calls.
- Small responses.
- Alerts/tokens.
