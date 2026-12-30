# ADE · AI + Data Engineering Lessons by Bharath

Live site: **https://bharathyadav524.github.io/ADE/**

A static learning portal (React + TypeScript + Vite) with 40 courses and 2,421 lessons. It runs on GitHub Pages with no backend.

---

## 1. Run on your computer

Node.js 20 LTS is recommended.

```powershell
npm.cmd ci            # first time only (installs packages)
npm.cmd run dev       # local site, usually http://localhost:5173
npm.cmd run validate  # check all lessons and quotes
npm.cmd run build     # production build into dist/
npm.cmd run preview   # test the production build
```

## 2. Publish

Push to `main`. The workflow `.github/workflows/deploy.yml` validates, builds and deploys to GitHub Pages automatically (Settings → Pages → Source must be **GitHub Actions**).

```powershell
git add .
git commit -m "Update portal"
git push origin main
```

---

## 3. Quote of the Day (owner only, all on github.com)

Quotes live in `content/quotes.json`. The homepage shows the quote for today's date; if today has none, it shows the most recent earlier quote. 31 starter quotes are included.

### Option A – GitHub Issue (easiest, works from your phone)

1. Repository → **Issues → New issue → Daily Quote**.
2. Type the quote (author and date are optional; leave the date empty for today, or enter a future date to schedule it).
3. Click **Submit new issue**.

The workflow `.github/workflows/daily-quote.yml` saves the quote, rebuilds the site and closes the issue. The quote is live in about 2–3 minutes. Only the repository owner (`bharathyadav524`) can publish quotes; issues from anyone else are ignored.

**One-time setup:** Settings → Actions → General → Workflow permissions → **Read and write permissions** (already set on your repository). If the "Daily Quote" form does not appear, also create a label named `daily-quote` under Issues → Labels.

### Option B – Edit the file

Open `content/quotes.json` on GitHub → pencil icon → add a line → **Commit changes**:

```json
{ "date": "2026-12-25", "text": "Your quote here.", "author": "Bharath" }
```

Remember the comma between items. If the file has a mistake, `npm run validate` (and the deploy workflow) stops with a clear message, so the live site is never broken.

---

## 4. Images in lessons

Put images in `public/images/courses/<course-id>/` and reference them with a **relative** path:

```markdown
![CPU architecture](images/courses/c01/cpu-architecture.svg "Caption shown under the image")
```

Do not start the path with `/` – relative paths work both on localhost and under `/ADE/`. Learners can click any image or diagram to zoom (Esc to close). SVG is preferred (sharp at any size, small files).

## 5. Lesson format

Lessons are Markdown files in `content/courses/<course>/<module>/`. Sections are shown with a learning-flow label:

| Flow step | Section headings |
|---|---|
| Understand | Interview Question, Technical Definition, Simple Explanation, Why It Matters, Comparisons |
| See | How It Works Internally, Visual Explanation, Architecture |
| Try | Real-World Example, Practical Implementation |
| Verify | Expected Output |
| Troubleshoot | Common Mistakes, Troubleshooting |
| Interview | Interview Questions (`### Q:` + `> level: … | type: … | exp: …`) |
| Practice | Practice |

Use ```` ```output ```` blocks for expected output – they are shown in green.

---

See `CHANGES.md` for what changed in this release.
