---
id: c24-t035
title: "Date functions"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, date-functions]
objectives:
  - "'Date functions' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t034]
related: [c24-t033, c24-t057]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Date functions**

## Short Interview Definition

Date functions get and format dates: utcnow, formatDateTime, addDays, addHours, startOfDay, convertTimeZone, ticks.

## Technical Definition

All times are UTC by default. `formatDateTime(ts,'yyyy-MM-dd')` uses .NET format strings (MM = month, mm = minutes). `convertFromUtc(utcnow(),'India Standard Time')` converts to IST. For tumbling windows use `@trigger().outputs.windowStartTime`.

## Detailed Explanation

Always decide whether folder dates are UTC or local, and keep it consistent.

## Simple Explanation

A calendar and clock that can jump forward/back and print dates in any style.

## Why It Matters

Date mistakes cause wrong partitions and missed data.

## How It Works Internally

1. Get base time (utcnow or trigger time).
2. Shift with addDays/addHours.
3. Convert time zone if needed.
4. Format string.

## Visual Explanation

Concept map for **Date functions**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Dynamic Content & Expressions"] --> T(["Date functions"])
  T --> D["What it is<br/>All times are UTC by default."]
  T --> W["Why it matters<br/>Date mistakes cause wrong<br/>partitions and missed data."]
  D --> E["Real example<br/>Yesterday's IST date for a daily<br/>folder: 2026-12-07."]
  D --> M["Watch out<br/>Using mm (minutes) instead of MM<br/>(month)."]
```

## Real-World Example

Yesterday's IST date for a daily folder: `2026-12-07`.

## Platform Syntax Reference

```json
"@formatDateTime(addDays(convertFromUtc(utcnow(),'India Standard Time'),-1),'yyyy-MM-dd')"
"@formatDateTime(trigger().outputs.windowStartTime,'yyyy/MM/dd/HH')"
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Using mm (minutes) instead of MM (month).
- Mixing UTC and IST dates in paths.

## Troubleshooting

Files land in the wrong date folder around midnight → time zone mismatch; convert explicitly.

## Interview Questions

### Q: Get yesterday's date in yyyy-MM-dd?
> level: Basic | type: Scenario-based

@formatDateTime(addDays(utcnow(),-1),'yyyy-MM-dd').

### Q: What time zone does utcnow use?
> level: Basic | type: Definition

UTC.

### Q: Folder dates are off by one day. Why?
> level: Intermediate | type: Troubleshooting

UTC vs local time conversion around midnight.

## Check Your Understanding

<details>
<summary>MM or mm for month?</summary>

**Answer:** MM.

</details>

## Practice

1. Build hourly path yyyy/MM/dd/HH from trigger time.

## Summary

- UTC by default.
- Format with .NET strings.
- Convert time zones explicitly.
