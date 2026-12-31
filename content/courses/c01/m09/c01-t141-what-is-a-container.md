---
id: c01-t141
title: "What is a Container?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [cloud, containers, docker]
objectives:
  - "Define a container and image."
  - "Compare containers and VMs."
  - "Know where containers run in Azure."
prerequisites: [c01-t140]
related: [c01-t142]
glossary:
  - term: "Container"
    definition: "A lightweight, isolated package of an application and its dependencies that shares the host operating system kernel."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Container?**

## Technical Definition

A **container** is a lightweight, isolated runtime environment that packages an **application with its libraries and configuration**, sharing the **host OS kernel** instead of running a full guest OS. It is created from an immutable **container image** (built from a **Dockerfile**) stored in a **registry** (Docker Hub, Azure Container Registry). Linux uses **namespaces** (isolation) and **cgroups** (resource limits). Containers start in seconds and run the same everywhere. **Kubernetes** orchestrates many containers.

## Simple Explanation

A container is like a lunch box: everything the app needs is packed inside, so it tastes the same at home, office or train. A VM is like carrying a whole kitchen.

## Why It Matters

"It works on my machine" disappears with containers. Data engineers containerize APIs, ingestion jobs, dbt, Airflow and ML models; Azure runs them on **Container Apps, AKS, Container Instances**; Databricks supports custom container images.

## How It Works Internally

1. Write a Dockerfile: base image, copy code, install dependencies, start command.
2. `docker build` creates layered image; `docker push` stores it in a registry.
3. `docker run` starts a container: isolated processes, filesystem, network.
4. cgroups limit CPU/memory; namespaces isolate process IDs, network and mounts.
5. Orchestrators (Kubernetes) schedule, scale and restart containers.

## Visual Explanation

![Containers share the host kernel](images/courses/c01/vm-vs-container.svg "Containers share the host kernel")

## Practical Implementation

Try it yourself:

```python
dockerfile = """FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY src/ ./src
ENV LOG_LEVEL=INFO
CMD ["python", "src/ingest.py"]"""

for n, line in enumerate(dockerfile.splitlines(), 1):
    instr = line.split()[0]
    role = {"FROM": "base layer", "WORKDIR": "set folder", "COPY": "add files (layer)",
            "RUN": "build step (layer)", "ENV": "config", "CMD": "start command"}[instr]
    print(f"{n}. {instr:8} -> {role}")
```

## Expected Output

```output
1. FROM     -> base layer
2. WORKDIR  -> set folder
3. COPY     -> add files (layer)
4. RUN      -> build step (layer)
5. COPY     -> add files (layer)
6. ENV      -> config
7. CMD      -> start command
```

Copying `requirements.txt` and installing before copying the source code lets Docker reuse the cached dependency layer when only code changes.

## Comparisons

| Container | Virtual machine |
|---|---|
| Shares host kernel | Own guest OS |
| MBs, starts in seconds | GBs, boots in minutes |
| Process-level isolation | Hardware-level isolation |
| Many per host | Fewer per host |
| Docker, Kubernetes | Hyper-V, Azure VMs |

## Common Mistakes

- Storing data inside the container filesystem — it disappears when the container is removed; use volumes/storage.
- Baking secrets into images.
- Huge images from full OS bases; use slim images and multi-stage builds.

## Interview Questions

### Q: What is a container?
> level: Basic | type: Definition | exp: Fresher

A lightweight isolated package of an application and its dependencies that runs as processes sharing the host OS kernel, created from a container image.

### Q: What is the difference between a container and a VM?
> level: Basic | type: Comparison | exp: Fresher

A VM virtualizes hardware and runs a full guest OS; a container virtualizes at OS level and shares the host kernel, so it is smaller, starts faster and is more portable but with lighter isolation.

### Q: What is the difference between a Docker image and a container?
> level: Intermediate | type: Conceptual | exp: 1–2 years

An image is the immutable, layered template (like a class). A container is a running (or stopped) instance created from that image (like an object), with its own writable layer.

## Practice

1. Write a Dockerfile for a Flask app.
2. List the Azure services that can run a container.

## Summary

- Container = **app + dependencies, shared kernel**.
- Image → registry → container.
- Kubernetes orchestrates containers at scale.
