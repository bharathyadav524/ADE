# Visuals update

- All 2,421 lessons now have a "Visual Explanation" diagram.
  - 1,379 topic-specific diagrams (example: real joins, Spark jobs, RAG flows, SCD2 rows, Kubernetes objects).
  - 995 lesson concept maps built from each lesson's own definition, example and common mistake.
  - 47 existing detailed diagrams kept.
- Diagrams are Mermaid, so they follow the portal light/dark theme.
- Checks: all 2,421 diagrams parse with Mermaid; `npm run validate` and `npm run build` pass.
- No "techsimplified" or YouTube text in the project.

Upload: push this folder to GitHub. The existing workflow in .github/workflows builds and deploys to GitHub Pages.
Local run: npm ci, then npm run dev.
