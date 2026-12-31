# Release: Course 01 complete (all 170 lessons)

## Content
- **Course 01 is now fully rewritten and published: 170 of 170 lessons** across all 10 modules
  (Computer Fundamentals, Operating Systems, Programming, Data Basics, Networking, Web & APIs,
  Databases, Software Engineering, Cloud, Data Engineering & AI).
- Lessons 31–170 rewritten in this release. Each lesson has: interview question, technical definition,
  simple explanation, why it matters, how it works internally, an original diagram, a runnable example
  with its real output, comparisons, common mistakes, three interview answers, practice tasks and a summary.
- **86 new original SVG diagrams** in `public/images/courses/c01/` (103 files in that folder in total).
  Every Course 01 lesson now has a visual.
- All Python examples use only the standard library and were executed; the printed output in each lesson
  is the real output. Examples that depend on your machine (architecture, timings, git hashes) say so.

# Release: ADE learning experience update

## Interface
- New **Espresso Dark** theme (brown, apricot, sage) as the default, plus **Night Reading** (softer) and **Day** (light). The moon/sun button cycles through them.
- Removed learner-facing internal labels: the IN REVIEW banner, the Available/Planned/Completed legend, status badges, version chips, version history and "Syllabus: Drafted".
  Lesson status is still kept in the files, so validation and builds work as before.
- Sidebar: simple empty ring for not-done lessons and a green tick for completed ones.
- Every lesson section shows its learning step: Understand → See → Try → Verify → Troubleshoot → Interview → Practice, with a step strip under the lesson title.
- Click any image or diagram to zoom full-screen (Esc or click to close).
- Output blocks are green; code colours match the new theme.
- Branding: "ADE · Bharath".

## Homepage
- **Quote of the Day** (from `content/quotes.json`, 31 quotes included).
- Lessons completed today, learning streak, and progress in your current course.
- Removed the "Sample lessons" section and "lessons available" counter.

## Content
- **Course 01 · Module 1 (Computer Fundamentals, 15 lessons) fully rewritten**: clear explanations, real examples, Python code with checked expected output, comparisons, common mistakes and three interview answers (basic, intermediate, advanced) per lesson.
- **9 original SVG diagrams** in `public/images/courses/c01/`: computer IPO model, motherboard hardware, software layers, CPU architecture, fetch–decode–execute cycle, memory hierarchy, RAM vs ROM, HDD vs SSD, binary and bytes.
- Other courses keep their current content; they will be upgraded in batches to the same standard.

## Automation
- `.github/workflows/daily-quote.yml` + `.github/ISSUE_TEMPLATE/daily-quote.yml` + `scripts/add-quote.mjs`: publish a quote by opening an Issue (owner only).
- Quotes are validated during `npm run validate` / build.

---

# Batch 2: Course 01 · Module 2 (Operating System Fundamentals)

- All **15 lessons rewritten** (c01-t016 to c01-t030): operating system, OS types, kernel, process, thread, multitasking, multiprocessing, memory management, virtual memory, file system, file permissions, CLI, GUI, environment variables, how the OS runs a program.
- **8 new original SVG diagrams** in `public/images/courses/c01/`: os-architecture, process-vs-thread, process-states, virtual-memory, file-system-tree, file-permissions, program-execution, multitasking-vs-multiprocessing.
- Python, Bash and PowerShell examples with expected output (deterministic outputs were run and checked).
- Progress: Course 01 Modules 1–2 done (30 of 170 lessons). Next: Module 3 Programming Fundamentals.
