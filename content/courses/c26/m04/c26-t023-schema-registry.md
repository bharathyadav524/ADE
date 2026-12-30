---
id: c26-t023
title: "Schema Registry"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, schema-registry]
objectives:
  - "Explain Schema Registry in an interview."
  - "Apply it in a failure-safe streaming design."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Streaming course review draft.
---
## Interview Question

**Schema Registry**

## Short Interview Definition

Schema Registry stores versioned schemas and compatibility rules for event serialization.

## Technical Definition

Producers register Avro/JSON Schema/Protobuf schemas; consumers resolve schema IDs; compatibility policies reject breaking changes.

## Detailed Explanation

Schema Registry stores versioned schemas and compatibility rules for event serialization.

**Internal mechanism:** Producers register Avro/JSON Schema/Protobuf schemas; consumers resolve schema IDs; compatibility policies reject breaking changes.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Add optional loyalty_id to an OrderPlaced event without breaking old consumers.

## Simple Explanation

Imagine an ongoing feed of records. For schema registry, the important idea is: Schema Registry stores versioned schemas and compatibility rules for event serialization.

## Why It Matters

Add optional loyalty_id to an OrderPlaced event without breaking old consumers.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Producers register Avro/JSON Schema/Protobuf schemas; consumers resolve schema IDs; compatibility policies reject breaking changes.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

Concept map for **Schema Registry**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Streaming Data Engineering<br/>module: Apache Kafka"] --> T(["Schema Registry"])
  T --> D["What it is<br/>Producers register Avro/JSON<br/>Schema/Protobuf schemas, consumers<br/>resolve schema IDs, compatibility<br/>policies reject ..."]
  T --> W["Why it matters<br/>Add optional loyalty_id to an<br/>OrderPlaced event without breaking<br/>old consumers."]
  D --> E["Real example<br/>Add optional loyalty_id to an<br/>OrderPlaced event without breaking<br/>old consumers."]
  D --> M["Watch out<br/>Changing a required field without<br/>testing backward compatibility."]
```

## Real-World Example

Add optional loyalty_id to an OrderPlaced event without breaking old consumers.

## Common Mistakes

- Changing a required field without testing backward compatibility.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Changing a required field without testing backward compatibility. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Schema Registry?
> level: Basic | type: Definition

Schema Registry stores versioned schemas and compatibility rules for event serialization.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Producers register Avro/JSON Schema/Protobuf schemas; consumers resolve schema IDs; compatibility policies reject breaking changes.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Add optional loyalty_id to an OrderPlaced event without breaking old consumers. Prevent this failure: Changing a required field without testing backward compatibility.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for schema registry?</summary>

**Answer:** Changing a required field without testing backward compatibility.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for schema registry.
2. Explain how you would test this case: Add optional loyalty_id to an OrderPlaced event without breaking old consumers.

## Summary

- Schema Registry stores versioned schemas and compatibility rules for event serialization.
- Producers register Avro/JSON Schema/Protobuf schemas; consumers resolve schema IDs; compatibility policies reject breaking changes.
- **Watch out:** Changing a required field without testing backward compatibility.
