# BharathYadav · AI + Data Engineering Learning Platform

A static learning platform (React + TypeScript + Vite) for AI Engineering and Data Engineering, from absolute beginner to 4+ years of experience. It hosts on **GitHub Pages** and needs no backend.

**Created by Bharath Kumar** · bharath524419@gmail.com

---

## What is included (v1.0 UI foundation)

| Area | Status |
|---|---|
| 6 tracks · 40 courses · 363 modules · 2,421 topics | Full syllabus structure (in `content/syllabus/`) |
| Lesson content | **4 sample lessons** (marked "Sample lesson"). All other topics show as **Planned**. |
| Pages | Home, All Courses, Course Overview, Lesson Reader, Search, Interview workspace, Projects + project pages, My Learning, Downloads, Glossary |
| Learning features | Learning / Interview mode, progress, bookmarks, notes, recently viewed, continue learning, version-change notice |
| Rich content | Code with highlighting + copy, KaTeX math, Mermaid diagrams, inline SVG diagrams, tables, callouts |
| Downloads | Lesson / module / course / interview notes as PDF (print-ready page → "Save as PDF") |
| Other | Dark/light mode, font size, reading width, reading progress bar, keyboard shortcuts, responsive layout, content validation, GitHub Actions deployment |

The syllabus for Course 01 and Course 12 (RAG) was drafted in detail. The other 38 courses have **proposed** syllabi. Each course page shows this as "Syllabus: Drafted" or "Syllabus: Proposed".

---

## 1. Run it on your computer

You need **Node.js 18.18 or newer** (Node 20 LTS recommended). Check with `node -v`.

```bash
npm install        # first time only
npm run dev        # opens a local dev server, usually http://localhost:5173
```

Other commands:

| Command | What it does |
|---|---|
| `npm run dev` | Builds content data and starts the dev server with live reload |
| `npm run validate` | Checks all content (IDs, links, versions, statuses, empty sections) without building |
| `npm run build` | Validates content, type-checks, and builds the production site into `dist/` |
| `npm run preview` | Serves the production build locally (use this to test before pushing) |
| `npm run new-lesson -- c01-t002` | Creates a new draft lesson file in the correct folder |

> After editing lesson files while `npm run dev` is running, run `npm run content` in another terminal (or restart dev) to regenerate the data.

Do **not** open `dist/index.html` by double-clicking it. Browsers block loading the data files from `file://`. Use `npm run preview`.

---

## 2. Deploy to GitHub Pages

The site uses a **hash router** (`/#/lesson/...`) and **relative asset paths** (`base: './'`). Because of this, the **same build works in both repository types without any config change**, and refreshing any lesson never gives a 404.

### Option A: Project repository (recommended)

Example: repository `learning-portal` → `https://bharathyadav524.github.io/learning-portal/`

1. Create a new **public** repository on GitHub, for example `learning-portal`.
2. In this project folder:
   ```bash
   git init
   git add .
   git commit -m "BharathYadav portal v1.0"
   git branch -M main
   git remote add origin https://github.com/bharathyadav524/learning-portal.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Open the **Actions** tab and wait for **"Build and deploy to GitHub Pages"** to turn green.
5. Open `https://bharathyadav524.github.io/learning-portal/`.

### Option B: Your existing user site (`bharathyadav524.github.io`)

The site appears at `https://bharathyadav524.github.io/`.

- Push this project into the `bharathyadav524.github.io` repository (on the `main` branch). It **replaces** whatever that site shows now, so back up the existing content first.
- Set **Settings → Pages → Source → GitHub Actions**, same as above.

### Differences between A and B

| | Project repo | User-site repo |
|---|---|---|
| URL | `…github.io/<repo>/` | `…github.io/` |
| `vite.config.ts` change | None | None |
| Affects existing site | No | Yes, it replaces it |

If your default branch is not `main`, edit `branches: [main]` in `.github/workflows/deploy.yml`.

---

## 3. Project structure

```text
content/
  syllabus/            tracks.json + c01.json … c40.json  (Course → Module → Topic, stable IDs)
  courses/c01/m01/     lesson Markdown files, e.g. c01-t001-what-is-a-computer.md
  _templates/lesson.md template used by `npm run new-lesson`
scripts/
  build-content.mjs    content → public/data/*.json (validation, Markdown, KaTeX, Prism, search index)
  new-lesson.mjs       creates a draft lesson file
  lib/                 shared loader, validator and renderer
src/
  pages/               Home, Courses, CourseOverview, Lesson, Search, Interview, Projects, MyLearning, Downloads, Glossary, PrintView
  components/          Sidebar, SearchDialog, LessonContent, ui, Icon
  features/            learning-store (progress, bookmarks, notes, settings), progress, search
  services/data.ts     data loading + catalog index
  styles/              app.css (design system), content.css (lesson typography, code, diagrams, print)
public/                favicon, .nojekyll   (public/data is generated – do not edit)
.github/workflows/     deploy.yml (GitHub Pages)
docs/CONTENT_GUIDE.md  how to write lessons, diagrams, math and interview questions
```

### How data flows

1. You write Markdown in `content/courses/...`.
2. `scripts/build-content.mjs` validates it and converts it to HTML at build time (code highlighting, KaTeX math), then writes:
   - `catalog.json`: every track, course, module and topic with its status (used by navigation)
   - `lessons/<id>.json`: one file per written lesson, **loaded only when opened**
   - `search.json`, `interview.json`, `glossary.json`, `projects.json`, `manifest.json`
3. The React app loads `catalog.json` once and fetches each lesson on demand. Mermaid diagrams load only when a lesson contains one.

---

## 4. Adding content

Read **`docs/CONTENT_GUIDE.md`** for the full guide. In short:

```bash
npm run new-lesson -- c01-t002     # creates content/courses/c01/m01/c01-t002-what-is-hardware.md
# write the lesson, then in its frontmatter set:  status: published  and  version: 1.0.0
npm run validate
npm run dev                        # check it in the browser
git add . && git commit -m "C01 M01: What is Hardware?" && git push
```

GitHub Actions rebuilds and publishes the site automatically.

Adding a **content ZIP** (for example `C01_M01_v1.zip`): extract it into the project root so that its files land in `content/courses/c01/m01/`, then run `npm run validate` and push.

---

## 5. Your learning data (honest notes)

- Progress, bookmarks, notes and settings are stored in **this browser only** (`localStorage`). They **do not sync** between devices or browsers.
- Use **My Learning → Export progress / Import** to move them.
- If the browser blocks storage (for example, some private modes), a warning appears and progress lasts only for that tab.

## 6. Downloads (honest notes)

- PDFs are created from the **current lesson content at download time**, so they always match the website version.
- The site opens a print-ready page. Choose **Save as PDF** in the print dialog. No PDF files are stored in the repository.
- Planned (unwritten) lessons are listed in module and course notes as "not yet available".

---

## 7. What was tested for this version

Tested locally with a production build, served under a sub-path (`/learning-portal/`, like a project repository) in headless Chromium:

- Pages render: home, courses (40 cards), track filter, course overview (modules expand), lesson reader, search page, interview workspace, projects, project detail, My Learning, downloads, glossary, and the not-found page.
- Lessons: Mermaid diagram renders, code highlighting, KaTeX math, inline SVG, table of contents, Interview mode hides answers, and "Reveal answer" works.
- Direct navigation and **page refresh** on a lesson URL work.
- Mark complete and bookmark **persist after reload**.
- Search for "embeddings" returns results across courses, and "shuffle" finds the Spark lesson.
- Module notes print view contains real lesson text plus "not yet available" entries, and a PDF was generated from it.
- Dark mode toggles. On a 390 px mobile viewport, the lesson and home pages have no horizontal overflow and the navigation drawer opens.
- `npm ci` from the committed lockfile works, `npm run validate` passes, and `npm run build` succeeds.

**Not tested here:** the actual GitHub Actions run on GitHub, and loading Google Fonts (blocked in the test environment; the site falls back to system fonts). Check both after your first push.

---

## 8. Tech choices

React 18, TypeScript, Vite 5, React Router (HashRouter), Markdown + YAML frontmatter, `marked`, Prism and KaTeX at build time, Mermaid lazy-loaded in the browser. Styling uses hand-written CSS with design tokens (`src/styles/app.css`) instead of Tailwind. This keeps the dependencies small and gives full control over the pink and yellow design system.
