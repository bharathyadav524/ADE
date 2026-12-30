---
id: c32-t014
title: "Background tasks"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [fastapi, backend, background-tasks]
objectives:
  - "Explain Background tasks in an interview."
  - "Implement a reliable secure backend endpoint."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 32 review draft.
---
## Interview Question

**Background tasks**

## Short Interview Definition

BackgroundTasks runs small tasks after sending the response, within the application process.

## Technical Definition

FastAPI schedules callables after response; work is not a durable distributed queue and can be lost on process failure.

## Detailed Explanation

**Meaning:** BackgroundTasks runs small tasks after sending the response, within the application process.

**Execution details:** FastAPI schedules callables after response; work is not a durable distributed queue and can be lost on process failure.

**Production example:** Send a low-priority notification after saving a record.

**Critical failure mode:** Running long ML training in BackgroundTasks instead of a worker queue.

## Simple Explanation

BackgroundTasks runs small tasks after sending the response, within the application process. A reliable API behaves like a carefully controlled service counter: it checks the request, does only the permitted work and returns a predictable answer.

## Why It Matters

Send a low-priority notification after saving a record. Clear contracts and failure handling prevent costly client and production issues.

## How It Works Internally

1. Receive and validate the HTTP request and caller identity.
2. FastAPI schedules callables after response; work is not a durable distributed queue and can be lost on process failure.
3. Apply business rules and access controls before returning data.
4. Return documented status/response and record safe diagnostics.

## Visual Explanation

Concept map for **Background tasks**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["APIs, FastAPI & Backend Engineering<br/>module: FastAPI Advanced"] --> T(["Background tasks"])
  T --> D["What it is<br/>FastAPI schedules callables after<br/>response, work is not a durable<br/>distributed queue and can be lost<br/>on process failure."]
  T --> W["Why it matters<br/>Send a low-priority notification<br/>after saving a record."]
  D --> E["Real example<br/>Send a low-priority notification<br/>after saving a record."]
  D --> M["Watch out<br/>Running long ML training in<br/>BackgroundTasks instead of a<br/>worker queue."]
```

## Real-World Example

Send a low-priority notification after saving a record.

## Common Mistakes

- Running long ML training in BackgroundTasks instead of a worker queue.
- Ignoring authentication, validation, timeout budgets or structured logs.

## Troubleshooting

**Specific issue:** Running long ML training in BackgroundTasks instead of a worker queue.

Reproduce with a minimal HTTP request; inspect method, URL, payload, status, correlation ID, exception and dependency latency. Compare the response to OpenAPI and test unauthorized access.

## Interview Questions

### Q: Background tasks?
> level: Basic | type: Definition

BackgroundTasks runs small tasks after sending the response, within the application process.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

FastAPI schedules callables after response; work is not a durable distributed queue and can be lost on process failure.

### Q: Describe a production scenario and risk.
> level: Advanced | type: Scenario-based

Send a low-priority notification after saving a record. **Risk:** Running long ML training in BackgroundTasks instead of a worker queue.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid for background tasks?</summary>

**Answer:** Running long ML training in BackgroundTasks instead of a worker queue.

</details>

## Practice

1. Decide when to use Celery/Service Bus for durable jobs.
2. Write one success, one validation-error and one authorization-error test.

## Summary

- BackgroundTasks runs small tasks after sending the response, within the application process.
- FastAPI schedules callables after response; work is not a durable distributed queue and can be lost on process failure.
- **Avoid:** Running long ML training in BackgroundTasks instead of a worker queue.
