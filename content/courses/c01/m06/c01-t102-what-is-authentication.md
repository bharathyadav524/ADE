---
id: c01-t102
title: What is Authentication?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- web-api-fundamentals
- what-is-authentication
objectives:
- Define what is authentication in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t101
related:
- c01-t103
glossary:
- term: What is Authentication
  definition: Authentication verifies the identity of a user or service.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is Authentication?**

## Technical Definition

Authentication verifies the identity of a user or service.

## Detailed Explanation

A trusted identity provider issues evidence such as a session or token after verification.

**Important distinction:** Authentication answers who you are, not what you can access.

## Simple Explanation

Think about this example: A user signs in with a password and MFA. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A user signs in with a password and MFA. Understanding the mechanism helps explain why the system behaves this way: A trusted identity provider issues evidence such as a session or token after verification.

## How It Works Internally

1. **Identify the system or input.** A user signs in with a password and MFA.
2. **Understand the mechanism.** A trusted identity provider issues evidence such as a session or token after verification.
3. **Check the result and limitations.** Authentication answers who you are, not what you can access.

## Visual Explanation

This diagram shows how **What is Authentication?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  U["User / app"] -->|"1 Who are you?"| AUTHN["Authentication<br/>password, MFA, token"]
  AUTHN -->|"identity verified"| AUTHZ["Authorization<br/>roles, permissions, policies"]
  AUTHZ -->|"allowed"| R["Resource"]
  AUTHZ -->|"denied"| X["403 Forbidden"]
  AUTHN -->|"failed"| Y["401 Unauthorized"]
```

## Real-World Example

A user signs in with a password and MFA.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is Authentication** | Authentication verifies the identity of a user or service. |
| **Important limitation or related concept** | Authentication answers who you are, not what you can access. |

## Common Mistakes

- Authentication answers who you are, not what you can access.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is Authentication?
> level: Basic | type: Definition | exp: Fresher

Authentication verifies the identity of a user or service.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

A trusted identity provider issues evidence such as a session or token after verification.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Authentication answers who you are, not what you can access. For example, A user signs in with a password and MFA.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: A trusted identity provider issues evidence such as a session or token after verification.
3. Describe why this example is useful: A user signs in with a password and MFA.

## Summary

- Authentication verifies the identity of a user or service.
- Authentication answers who you are, not what you can access.
