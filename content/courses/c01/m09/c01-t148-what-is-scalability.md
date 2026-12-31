---
id: c01-t148
title: "What is Scalability?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [cloud, scalability]
objectives:
  - "Define scalability."
  - "Compare vertical and horizontal scaling."
  - "Explain autoscaling and its requirements."
prerequisites: [c01-t147]
related: [c01-t149]
glossary:
  - term: "Scalability"
    definition: "The ability of a system to handle increased load by adding resources while keeping acceptable performance."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Scalability?**

## Technical Definition

**Scalability** is the ability of a system to **handle growing load** — more users, requests or data — by **adding resources** while maintaining acceptable performance. **Vertical scaling (scale up)** gives one machine more CPU/RAM; **horizontal scaling (scale out)** adds more machines/instances that share the work. **Elasticity** is scaling automatically up and down with demand (**autoscaling**).

## Simple Explanation

A restaurant gets busy: scale up = give the one cook a bigger stove; scale out = hire more cooks working in parallel.

## Why It Matters

Spark is built to scale out across many workers; Databricks autoscaling adds/removes workers; Azure SQL scales up by vCores; Event Hubs scales with partitions/throughput units. Data partitioning is what makes horizontal scaling of data work possible.

## How It Works Internally

1. Measure load and bottlenecks (CPU, memory, I/O, network).
2. Scale up: change to a bigger size (often brief restart).
3. Scale out: add instances behind a load balancer or workers in a cluster.
4. Make components **stateless** and partition data so work can be split.
5. Autoscale rules (e.g. CPU > 70% for 5 min → add instance) adjust capacity.

## Visual Explanation

![Scale up vs scale out](images/courses/c01/scale-up-out.svg "Scale up vs scale out")

## Practical Implementation

Try it yourself:

```python
import math

def job_hours(data_gb, workers, gb_per_worker_hour=50, overhead_per_worker=0.02):
    return data_gb / (workers * gb_per_worker_hour) + overhead_per_worker * workers

for w in [2, 4, 8, 16, 32]:
    print(f"{w:>2} workers -> {job_hours(2000, w):5.2f} hours")
```

## Expected Output

```output
 2 workers -> 20.04 hours
 4 workers -> 10.08 hours
 8 workers ->  5.16 hours
16 workers ->  2.82 hours
32 workers ->  1.89 hours
```

Adding workers cuts time a lot at first, but coordination overhead grows, so returns diminish (32 workers is slower than 16 in this model). Real Spark jobs behave similarly because of shuffles and skew.

## Comparisons

| Scale up (vertical) | Scale out (horizontal) |
|---|---|
| Bigger machine | More machines |
| Simple, no code change | Needs distributed/stateless design |
| Hard limit (largest size) | Near-unlimited |
| Single point of failure | Built-in redundancy |
| Azure SQL vCores | Databricks workers, App Service instances |

## Common Mistakes

- Scaling out a job that is slow because of data skew — fix the skew first.
- Stateful servers (sessions in memory) that break when scaled out.
- Autoscale without max limits, causing surprise bills.

## Interview Questions

### Q: What is scalability?
> level: Basic | type: Definition | exp: Fresher

The ability of a system to handle increased load by adding resources while maintaining acceptable performance.

### Q: What is the difference between vertical and horizontal scaling?
> level: Basic | type: Comparison | exp: Fresher

Vertical scaling adds more power (CPU/RAM) to one machine; horizontal scaling adds more machines/instances to share the load.

### Q: Why doesn't adding more Spark workers always make a job faster?
> level: Advanced | type: Troubleshooting | exp: 3–4 years

Bottlenecks like data skew (one huge partition), too few partitions, shuffles, driver-side operations, small files, or a slow source/sink limit parallelism. Coordination overhead also grows. Fix partitioning and skew before adding workers.

## Practice

1. Change `overhead_per_worker` to 0.005 and find the best worker count.
2. Write an autoscale rule in plain English for a web app.

## Summary

- Scalability = **handle more load by adding resources**.
- Up (bigger) vs out (more).
- Partitioning + statelessness enable scale-out.
