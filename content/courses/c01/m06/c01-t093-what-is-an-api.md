---
id: c01-t093
title: "What is an API?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [web, api]
objectives:
  - "Define an API."
  - "Name API styles and examples."
  - "Call an API-like interface in code."
prerequisites: [c01-t092]
related: [c01-t094]
glossary:
  - term: "API"
    definition: "Application Programming Interface: a defined contract that lets one program use another program's functions or data."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is an API?**

## Technical Definition

An **API (Application Programming Interface)** is a **defined contract** — operations, inputs, outputs, errors and rules — through which one piece of software uses the functions or data of another **without knowing its internal implementation**. APIs exist at many levels: library APIs (pandas functions), OS APIs, and **web APIs** accessed over HTTP (**REST**, **GraphQL**, **SOAP**, **gRPC**).

## Simple Explanation

An API is a restaurant menu: it lists what you can order and what you get back. You do not need to know how the kitchen works.

## Why It Matters

APIs are a top data source: Salesforce, ServiceNow, payment gateways, weather, social media, internal microservices. Azure itself is managed through REST APIs. Data engineers read API docs for authentication, rate limits, pagination and incremental extraction.

## How It Works Internally

1. The provider publishes documentation (often an **OpenAPI/Swagger** spec).
2. The consumer authenticates (API key or OAuth token).
3. It sends a request matching the contract.
4. The provider validates, processes and returns a structured response or error.
5. Versioning (`/v1/`) protects consumers from breaking changes.

## Visual Explanation

![An API is a contract between programs](images/courses/c01/api-contract.svg "An API is a contract between programs")

## Practical Implementation

Try it yourself:

```python
import json, statistics

print("Library API:", statistics.median([3, 1, 4, 1, 5]))
print("JSON API   :", json.dumps({"ok": True}))

def weather_api(city, units="C"):
    """Contract: city (str) -> {'city', 'temp', 'units'}; raises ValueError for unknown city."""
    data = {"Hyderabad": 31, "Pune": 27}
    if city not in data:
        raise ValueError(f"unknown city: {city}")
    return {"city": city, "temp": data[city], "units": units}

print(weather_api("Hyderabad"))
try:
    weather_api("Atlantis")
except ValueError as e:
    print("Documented error:", e)
```

## Expected Output

```output
Library API: 3
JSON API   : {"ok": true}
{'city': 'Hyderabad', 'temp': 31, 'units': 'C'}
Documented error: unknown city: Atlantis
```

## Comparisons

| REST | GraphQL | SOAP | gRPC |
|---|---|---|---|
| Resources + HTTP methods | One endpoint, client picks fields | XML envelopes, WSDL | Binary Protobuf over HTTP/2 |
| JSON, simple | Flexible queries | Strict, enterprise | Fast, service-to-service |

## Common Mistakes

- Ignoring rate limits → HTTP 429 and blocked keys.
- Not handling pagination, so only the first page is loaded.
- Hard-coding API keys in code.

## Interview Questions

### Q: What is an API?
> level: Basic | type: Definition | exp: Fresher

An Application Programming Interface: a defined contract that lets one program use another program's functions or data without knowing its internal implementation.

### Q: Give examples of APIs a data engineer uses.
> level: Basic | type: Scenario-based | exp: Fresher

Source system REST APIs (Salesforce, ServiceNow), Azure REST APIs, Databricks REST API, Graph API, and library APIs like pandas and PySpark.

### Q: What should you check before building ingestion from a new API?
> level: Intermediate | type: Production engineering | exp: 1–2 years

Authentication method, rate limits, pagination style, incremental filters (modified since), data volume, response format and schema stability, error codes, versioning and terms of use.

## Practice

1. Find the OpenAPI/Swagger page of any public API.
2. Write the contract (inputs/outputs/errors) for a "get employee" API.

## Summary

- API = **contract between programs**.
- Web API styles: REST, GraphQL, SOAP, gRPC.
- Check auth, limits, pagination before ingesting.
