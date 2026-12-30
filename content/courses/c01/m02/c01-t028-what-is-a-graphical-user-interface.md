---
id: c01-t028
title: "What is a Graphical User Interface?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-10
tags: [computer-science, operating-systems, what-is-a-graphical-user-interface]
objectives:
  - "Explain what a GUI is and its main elements."
  - "Compare GUI and CLI use cases."
  - "Relate GUIs to data tools engineers use."
prerequisites: [c01-t027]
related: [c01-t029]
glossary:
  - term: "Graphical user interface (GUI)"
    definition: "A visual interface where users interact with windows, icons, menus and buttons using a mouse, keyboard or touch."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-10
    note: Rewritten with clearer explanations, original diagrams, code with expected output and detailed interview answers.
---
## Interview Question

**What is a graphical user interface?**

## Technical Definition

A **graphical user interface (GUI)** lets users interact with software through **visual elements** — windows, icons, menus, buttons and forms — using a mouse, keyboard or touch. It follows the **WIMP** model (Windows, Icons, Menus, Pointer). The OS’s windowing system and graphics drivers draw the GUI and deliver input events to applications.

## Simple Explanation

A GUI shows you **pictures and buttons** so you do not need to remember commands. To delete a file you drag it to the Recycle Bin instead of typing `Remove-Item`.

## Why It Matters

Many data tools are GUI-first: **Power BI**, the **Azure portal**, **ADF Studio** (drag-and-drop pipelines), **Databricks notebooks** and **SQL Server Management Studio**. They are great for exploring and learning; production work is then usually automated through code and CLI.

## How It Works Internally

1. The app describes its window and controls (buttons, text boxes).
2. The OS’s **window manager** and graphics stack draw them, often using the **GPU**.
3. When you click, the mouse driver sends an **event** to the OS.
4. The OS sends the event to the window under the pointer.
5. The app’s **event loop** handles it (for example runs the “Save” code) and redraws the screen.

## Visual Explanation

```mermaid
flowchart LR
  U["You click 'Save'"] --> D["Mouse driver"]
  D --> OS["OS window manager<br/>finds the window under the pointer"]
  OS --> A["App event loop<br/>runs the Save code"]
  A --> F["File saved to disk"]
  A --> R["Screen redrawn<br/>(GPU)"]
```

## Real-World Example

Building an ADF pipeline: in **ADF Studio (GUI)** you drag a Copy activity onto the canvas and set source and sink. Behind the scenes, ADF saves this as **JSON**. Teams then store that JSON in Git and deploy it with CI/CD — combining an easy GUI with repeatable code.

## Comparisons

| GUI | CLI |
|---|---|
| Visual, easy to discover | Text commands, must learn them |
| Slower for repetitive tasks | Fast and scriptable |
| Uses more memory and graphics | Very light, works over SSH |
| Best for exploring, reporting, design | Best for automation and servers |

## Common Mistakes

- **Doing production changes only by clicking**, with no record of what changed. Use code or export the configuration.
- **Thinking GUI tools cannot be automated.** Most (ADF, Power BI, Azure) have APIs or CLIs too.
- **Assuming servers have a GUI.** Linux servers usually do not.

## Interview Questions

### Q: What is a GUI?
> level: Basic | type: Definition | exp: Fresher

A GUI is a visual interface with windows, icons, menus and buttons that users operate with a mouse, keyboard or touch. Examples: Windows desktop, Excel, Power BI, the Azure portal.

### Q: When would you choose a CLI over a GUI?
> level: Intermediate | type: Comparison | exp: Fresher

For repetitive tasks, automation, remote servers without a desktop, CI/CD pipelines, and when you need exact, repeatable steps. A GUI is better for learning, exploring data, designing dashboards and one-off visual tasks.

### Q: Your team builds ADF pipelines in the GUI. How do you make deployments reliable?
> level: Advanced | type: Production engineering | exp: 3–4 years

Connect ADF to Git so every change is saved as JSON in a branch, use pull requests for review, publish ARM templates from the collaboration branch, and deploy to test and production with a CI/CD pipeline using parameters for environment-specific values. The GUI stays the design tool; Git and pipelines provide history, review and repeatable releases.

## Practice

Name two tasks you would do in a GUI and two you would automate with a CLI in a data project.

## Summary

- A GUI uses **windows, icons, menus and a pointer**.
- The OS turns clicks into **events** handled by the app’s **event loop**.
- Use GUIs to **explore and design**; use code/CLI to **automate and deploy**.
