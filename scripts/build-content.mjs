// Generates public/data/* from content/. Run automatically by `npm run build` and `npm run dev`.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadSyllabus, loadLessons } from './lib/content.mjs';
import { createRenderer, kindOf, slugify } from './lib/render.mjs';

const OUT = path.join(ROOT, 'public', 'data');
const errors = [];
const warnings = [];
const { tracks, courses, lessonIndex } = loadSyllabus(errors);
const lessons = loadLessons(lessonIndex, errors, warnings);
const { render, renderInline } = createRenderer();

const LEVELS = ['Basic', 'Intermediate', 'Advanced', 'Follow-up'];
const EXPS = ['Fresher', '1–2 years', '3–4 years', '4+ years'];
const TYPES = ['Definition', 'Conceptual', 'Comparison', 'Internal working', 'Coding', 'Architecture', 'Troubleshooting', 'Scenario-based', 'Production engineering'];
const strip = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();

function parseQuestions(md, lessonId, file) {
  const parts = md.split(/^### Q:\s*/m);
  const intro = parts.shift();
  const questions = parts.map((part, i) => {
    const lines = part.split('\n');
    const question = lines.shift().trim();
    let meta = {};
    if (/^>\s*level:/i.test(lines[0]?.trim() || '')) {
      meta = Object.fromEntries(
        lines.shift().replace(/^>\s*/, '').split('|').map((kv) => {
          const [k, ...v] = kv.split(':');
          return [k.trim().toLowerCase(), v.join(':').trim()];
        }),
      );
    }
    const level = meta.level || 'Basic';
    const exp = (meta.exp || 'Fresher').replace('-', '–');
    const type = meta.type || 'Conceptual';
    if (!LEVELS.includes(level)) errors.push(`${file}: question "${question}" has unknown level "${level}"`);
    if (!EXPS.includes(exp)) errors.push(`${file}: question "${question}" has unknown exp "${exp}"`);
    if (!TYPES.includes(type)) errors.push(`${file}: question "${question}" has unknown type "${type}"`);
    const answer = lines.join('\n').trim();
    if (!answer) errors.push(`${file}: question "${question}" has no answer`);
    return { id: `${lessonId}-q${i + 1}`, question: renderInline(question), level, exp, type, answerHtml: render(answer) };
  });
  return { introHtml: intro.trim() ? render(intro) : '', questions };
}

function buildLesson(L) {
  const { data, body, where } = L;
  const chunks = body.split(/^## /m);
  const lead = chunks.shift().trim();
  const sections = [];
  const used = new Set();
  for (const chunk of chunks) {
    const nl = chunk.indexOf('\n');
    const title = (nl < 0 ? chunk : chunk.slice(0, nl)).trim();
    const md = nl < 0 ? '' : chunk.slice(nl + 1).trim();
    if (!md) {
      errors.push(`${L.file}: section "${title}" is empty (remove empty headings)`);
      continue;
    }
    let id = slugify(title);
    while (used.has(id)) id += '-x';
    used.add(id);
    const kind = kindOf(title);
    if (kind === 'interview') {
      const { introHtml, questions } = parseQuestions(md, L.id, L.file);
      sections.push({ id, title, kind, html: introHtml, questions });
    } else sections.push({ id, title, kind, html: render(md) });
  }
  const text = strip(sections.map((s) => s.html + (s.questions || []).map((q) => q.question + q.answerHtml).join(' ')).join(' '));
  const words = text.split(' ').length;
  const glossary = (data.glossary || []).filter((g) => g && g.term && g.definition).map((g) => ({ term: String(g.term), definition: String(g.definition) }));
  const objectives = (data.objectives || []).filter((o) => typeof o === 'string' && o.trim());
  return {
    id: L.id,
    title: where.topic.title,
    courseId: where.course.id,
    moduleId: where.module.id,
    status: data.status,
    sample: !!data.sample,
    difficulty: data.difficulty || 'Beginner',
    readingTime: data.readingTime || Math.max(1, Math.round(words / 200)),
    version: data.version,
    updated: data.updated,
    hash: L.hash,
    tags: data.tags || [],
    objectives,
    prerequisites: data.prerequisites || [],
    related: data.related || [],
    glossary,
    changelog: data.changelog || [],
    leadHtml: lead ? render(lead) : '',
    sections,
    _text: text,
  };
}

// ---------- build ----------
const built = new Map();
for (const L of lessons.values()) {
  try {
    built.set(L.id, buildLesson(L));
  } catch (e) {
    errors.push(`${L.file}: ${e.message}`);
  }
}

// ---------- daily quotes (content/quotes.json) ----------
let quotes = [];
const quotesFile = path.join(ROOT, 'content', 'quotes.json');
if (fs.existsSync(quotesFile)) {
  try {
    const raw = JSON.parse(fs.readFileSync(quotesFile, 'utf8'));
    if (!Array.isArray(raw)) throw new Error('must be a JSON array');
    const seenDates = new Set();
    raw.forEach((q, i) => {
      if (!q || !/^\d{4}-\d{2}-\d{2}$/.test(String(q.date || ''))) errors.push(`content/quotes.json: item ${i + 1} needs "date" like 2026-12-09`);
      else if (seenDates.has(q.date)) errors.push(`content/quotes.json: date ${q.date} is used twice`);
      else seenDates.add(q.date);
      if (!q || typeof q.text !== 'string' || !q.text.trim()) errors.push(`content/quotes.json: item ${i + 1} needs "text"`);
    });
    quotes = raw.filter((q) => q && q.text).map((q) => ({ date: q.date, text: String(q.text).trim(), author: String(q.author || 'Bharath').trim() }));
    quotes.sort((a, b) => a.date.localeCompare(b.date));
  } catch (e) {
    errors.push(`content/quotes.json is not valid JSON: ${e.message} (check for a missing comma or quote mark)`);
  }
}

if (warnings.length) console.warn(`\n⚠ ${warnings.length} warning(s):\n  - ` + warnings.join('\n  - '));
if (errors.length) {
  console.error(`\n✖ Content validation failed with ${errors.length} error(s):\n  - ` + errors.join('\n  - '));
  process.exit(1);
}
if (process.argv.includes('--check')) {
  console.log(`✔ Content valid: ${courses.length} courses, ${lessonIndex.size} topics, ${lessons.size} lesson files, ${quotes.length} quotes.`);
  process.exit(0);
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'lessons'), { recursive: true });
const write = (name, obj) => fs.writeFileSync(path.join(OUT, name), JSON.stringify(obj));

// Catalog: compact lesson rows [id, title, status, sample(0/1), version]
const catalog = {
  generated: new Date().toISOString(),
  tracks,
  courses: courses.map((c) => ({
    id: c.id, number: c.number, title: c.title, track: c.track, level: c.level,
    syllabusStatus: c.syllabusStatus, description: c.description,
    technologies: c.technologies, prerequisites: c.prerequisites,
    modules: c.modules.map((m) => ({
      id: m.id, title: m.title,
      lessons: m.topics.map((t) => {
        const b = built.get(t.id);
        return [t.id, t.title, b ? b.status : 'planned', b?.sample ? 1 : 0, b ? b.version : ''];
      }),
    })),
  })),
};
write('catalog.json', catalog);
write('quotes.json', quotes);

const search = [];
const interview = [];
const glossary = [];
for (const b of built.values()) {
  if (b.status === 'planned') continue;
  const { _text, ...lesson } = b;
  write(`lessons/${b.id}.json`, lesson);
  const def = b.sections.find((s) => s.kind === 'definition' || s.kind === 'simple');
  search.push({ id: b.id, tags: b.tags, headings: b.sections.map((s) => s.title), snippet: def ? strip(def.html).slice(0, 240) : _text.slice(0, 240), text: _text.slice(0, 4000).toLowerCase() });
  for (const s of b.sections)
    for (const q of s.questions || [])
      interview.push({ ...q, lessonId: b.id, courseId: b.courseId, sample: b.sample, status: b.status });
  for (const g of b.glossary) glossary.push({ ...g, lessonId: b.id });
}
glossary.sort((a, b) => a.term.localeCompare(b.term));
write('search.json', search);
write('interview.json', interview);
write('glossary.json', glossary);

// Projects come from Course 37 & 38 project modules.
const projects = [];
for (const cid of ['c37', 'c38']) {
  const c = courses.find((x) => x.id === cid);
  if (!c) continue;
  const std = c.modules.find((m) => m.title.startsWith('Project Standard'));
  for (const m of c.modules) {
    if (m === std) continue;
    for (const t of m.topics)
      projects.push({ id: t.id, title: t.title, courseId: c.id, category: m.title.replace(/ Projects$/, ''), status: built.get(t.id)?.status || 'planned' });
  }
  if (std) catalog.projectStandard = std.topics.map((t) => t.title);
}
write('projects.json', { standard: catalog.projectStandard || [], projects });

// Version manifest (used to show "updated since you completed it").
write('manifest.json', Object.fromEntries([...built.values()].map((b) => [b.id, { version: b.version, updated: b.updated, hash: b.hash }])));

const counts = { planned: 0, draft: 0, review: 0, published: 0 };
catalog.courses.forEach((c) => c.modules.forEach((m) => m.lessons.forEach((l) => counts[l[2]]++)));
console.log(`✔ Built content: ${courses.length} courses, ${lessonIndex.size} topics | published ${counts.published}, review ${counts.review}, draft ${counts.draft}, planned ${counts.planned}`);
