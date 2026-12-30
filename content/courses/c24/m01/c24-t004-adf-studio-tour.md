---
id: c24-t004
title: "ADF Studio tour"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, adf-studio-tour]
objectives:
  - "'ADF Studio tour' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t003]
related: [c24-t001, c24-t085]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**ADF Studio tour**

## Short Interview Definition

ADF Studio is the browser-based authoring tool for Data Factory, with hubs for Home, Author, Monitor and Manage.

## Technical Definition

**Author** hub: pipelines, datasets, data flows, Power Query, templates; debug runs. **Monitor** hub: pipeline, trigger and activity runs, IR status, alerts. **Manage** hub: linked services, integration runtimes, triggers, Git configuration, global parameters, ARM template export, managed private endpoints, credentials. With Git enabled you work in branches and Save commits to Git; **Publish** deploys from the collaboration branch to the live factory.

## Detailed Explanation

Daily workflow in Studio:

1. Manage → create linked services and IRs.
2. Author → build dataset and pipeline, click **Debug**.
3. Save (commits to your feature branch), raise a pull request.
4. After merge, **Publish** (or CI/CD deploys).
5. Monitor → check trigger and pipeline runs.

**Practical situation:** A new engineer uses the Copy Data tool in Studio to generate a SQL-to-ADLS pipeline, then customizes it in the Author hub.

## Simple Explanation

Studio is like the dashboard of a car: one area to drive (Author), one to see the speed and warnings (Monitor), and one for settings (Manage).

## Why It Matters

Interviewers may ask where to configure things (IR, Git, triggers) and the difference between Debug and triggered runs.

## How It Works Internally

1. Open adf.azure.com and select the factory.
2. Configure Git in Manage.
3. Create linked services and IR in Manage.
4. Build and Debug in Author.
5. Publish and monitor.

## Visual Explanation

Concept map for **ADF Studio tour**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: ADF Foundations"] --> T(["ADF Studio tour"])
  T --> D["What it is<br/>Author hub: pipelines, datasets,<br/>data flows, Power Query,<br/>templates, debug runs."]
  T --> W["Why it matters<br/>Interviewers may ask where to<br/>configure things (IR, Git,<br/>triggers) and the difference<br/>between Debug ..."]
  D --> E["Real example<br/>An on-call engineer filters<br/>Monitor by status Failed for the<br/>last 24 hours, reruns failed<br/>pipelines from the ..."]
  D --> M["Watch out<br/>Thinking Debug runs use triggers<br/>(they do not)."]
```

## Comparison Table

| Hub | Use |
| --- | --- |
| Author | Build and debug |
| Monitor | Run history and status |
| Manage | Connections, IR, Git, triggers, parameters |

## Real-World Example

An on-call engineer filters Monitor by status Failed for the last 24 hours, reruns failed pipelines from the failed activity, and checks IR CPU in the Integration runtimes view.

## Common Mistakes

- Thinking Debug runs use triggers (they do not).
- Forgetting to Publish, so triggers run the old version.
- Working in live mode without Git.

## Troubleshooting

If changes are not running in scheduled runs, check whether they were published; triggers always run the published (live) version.

## Interview Questions

### Q: What are the hubs in ADF Studio?
> level: Basic | type: Definition

Home, Author, Monitor and Manage.

### Q: Debug run vs triggered run?
> level: Intermediate | type: Comparison

Debug runs the current canvas version (even unpublished) interactively; triggered runs execute the published version.

### Q: Where do you configure Git and IRs?
> level: Basic | type: Definition

In the Manage hub.

## Check Your Understanding

<details>
<summary>You changed a pipeline but the 2 AM trigger ran old logic. Why?</summary>

**Answer:** The change was not published.

</details>

## Practice

1. Open each hub and list three things it contains.
2. Run a pipeline in Debug and then via Trigger now after publishing.

## Summary

- Author, Monitor, Manage hubs.
- Save to Git, Publish to live.
- Triggers run the published version.
