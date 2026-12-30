---
id: c01-t013
title: "What is Input and Output?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-09
tags: [computer-science, fundamentals, what-is-input-and-output]
objectives:
  - "Define input and output with examples."
  - "Classify devices as input, output or both."
  - "Relate I/O to programs and data pipelines."
prerequisites: [c01-t012]
related: [c01-t014]
glossary:
  - term: "Input/Output (I/O)"
    definition: "The communication between a computer and the outside world: input brings data in, output sends results out."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-09
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is input and output?**

## Technical Definition

**Input** is any data or signal sent **into** a computer (from a keyboard, mouse, sensor, file or network). **Output** is any data or signal the computer sends **out** (to a screen, speaker, printer, file or network). Together they are called **I/O**.

## Simple Explanation

You talk to the computer with **input** devices and it answers through **output** devices. Some devices do both: a touch screen takes your touch (input) and shows the picture (output); a network card sends and receives data.

| Input | Output | Both |
|---|---|---|
| keyboard, mouse, microphone | monitor, speaker | touch screen |
| camera, scanner | printer, projector | network card, Wi-Fi |
| sensors (temperature, GPS) | headphones | USB drive, SSD |

## Why It Matters

For programs, I/O also means **reading and writing files, databases and APIs**. In data engineering, a pipeline is mostly I/O: read from a source, write to a target. I/O is often the slowest part, so batching and efficient formats matter.

## How It Works Internally

1. A device sends data to its **controller** (USB, display, network).
2. The device **driver** passes it to the **operating system**.
3. The OS delivers it to the right **application** (the window you are typing in).
4. For output, the app asks the OS; the OS uses the driver to send data to the device.
5. Large transfers use **DMA** (direct memory access) so data moves between device and RAM without the CPU copying every byte.

## Visual Explanation

![Input, processing, storage and output](images/courses/c01/computer-ipo.svg "Input devices send data in; output devices show the results")

## Practical Implementation

Input and output in a tiny Python program:

```python
name = input("Enter your name: ")      # input from keyboard
marks = [78, 85, 92]
average = sum(marks) / len(marks)       # processing
print(f"Hello {name}, your average is {average:.1f}")   # output to screen
```

## Expected Output

```output
Enter your name: Asha
Hello Asha, your average is 85.0
```

`Asha` is what the user typed. (78 + 85 + 92) ÷ 3 = 85.0.

## Comparisons

| Human I/O | Program I/O |
|---|---|
| keyboard, screen | files, databases, APIs |
| measured by how it feels | measured in MB/s, latency, requests/s |

## Common Mistakes

- **Calling a hard disk “input only”.** Storage is both input and output.
- **Forgetting the network is I/O.** API calls and database queries are I/O and are usually slower than CPU work.
- **Doing one tiny I/O call per row** instead of batching reads and writes.

## Interview Questions

### Q: What is input and output? Give examples.
> level: Basic | type: Definition | exp: Fresher

Input is data going into the computer, for example keyboard, mouse, microphone or sensor data. Output is data coming out, for example the screen, speakers or printer. Devices such as touch screens, network cards and SSDs do both.

### Q: What is an I/O-bound program?
> level: Intermediate | type: Conceptual | exp: 1–2 years

A program whose speed is limited by waiting for input/output — disk, network, database or API — rather than by CPU calculations. Signs are low CPU usage while the program is slow. Fixes include batching, parallel or asynchronous I/O, caching and more efficient formats.

### Q: An ingestion job calls an API once per record for 1 million records. What is wrong and how do you improve it?
> level: Advanced | type: Scenario-based | exp: 3–4 years

Each call has network latency, so 1 million sequential calls take a very long time and may hit rate limits. Use the API’s **bulk/batch** endpoint or pagination, run a limited number of calls **concurrently**, add **retries with backoff**, and write results in batches. Measure throughput and respect the provider’s rate limits.

## Practice

1. Classify: webcam, printer, Wi-Fi card, microphone, monitor, USB pen drive.
2. Change the marks in the program to `[60, 70, 95]`. What average will it print?

## Summary

- **Input** = data in; **output** = data out; many devices do **both**.
- The OS and drivers manage all I/O.
- For programs, files, databases and APIs are I/O — often the slowest part.
