import type { CatalogIndex } from '../services/data';
import type { InterviewItem, SearchDoc } from '../types';

export type ResultType = 'course' | 'module' | 'lesson' | 'question';
export interface SearchResult {
  type: ResultType;
  id: string;
  to: string;
  title: string;
  context: string;
  snippet?: string;
  track: string;
  available: boolean;
  score: number;
}

const norm = (s: string) => s.toLowerCase().replace(/<[^>]+>/g, ' ');
export const tokens = (q: string) => norm(q).split(/[^a-z0-9+#.]+/).filter((w) => w.length > 0);

function makeSnippet(text: string, words: string[], fallback: string) {
  const i = words.map((w) => text.indexOf(w)).filter((x) => x >= 0).sort((a, b) => a - b)[0];
  if (i === undefined) return fallback;
  const start = Math.max(0, i - 70);
  return (start > 0 ? '…' : '') + text.slice(start, start + 200).trim() + '…';
}

/**
 * Searches courses, modules, every syllabus topic (by title), full text of
 * available lessons (tags, headings, body) and interview questions.
 */
export function runSearch(idx: CatalogIndex, docs: SearchDoc[], questions: InterviewItem[], query: string): SearchResult[] {
  const words = tokens(query);
  if (!words.length) return [];
  const out: SearchResult[] = [];
  const all = (hay: string) => words.every((w) => hay.includes(w));
  const docById = new Map(docs.map((d) => [d.id, d]));

  for (const c of idx.courses) {
    const hay = norm(`${c.title} ${c.description} ${c.technologies.join(' ')}`);
    if (all(hay)) {
      const inTitle = words.every((w) => norm(c.title).includes(w)) || c.technologies.some((t) => words.every((w) => norm(t).includes(w)));
      out.push({ type: 'course', id: c.id, to: `/course/${c.id}`, title: c.title, context: `Course ${c.number} · ${c.level}`, snippet: c.description, track: c.track, available: true, score: inTitle ? 90 : 40 });
    }
    c.modules.forEach((m, mi) => {
      if (all(norm(m.title)))
        out.push({ type: 'module', id: m.id, to: `/course/${c.id}#${m.id}`, title: m.title, context: `${c.title} · Module ${mi + 1}`, track: c.track, available: m.lessons.some((l) => l[2] !== 'planned'), score: 55 });
    });
  }

  for (const l of idx.ordered) {
    const doc = docById.get(l.id);
    const title = norm(l.title);
    const titleHit = all(title);
    const tagHit = doc ? all(norm(doc.tags.join(' '))) : false;
    const headHit = doc ? all(norm(doc.headings.join(' '))) : false;
    const textHit = doc ? all(doc.text) : false;
    if (!titleHit && !tagHit && !textHit && !headHit) continue;
    let score = titleHit ? 70 : tagHit ? 50 : headHit ? 35 : 20;
    if (l.status !== 'planned') score += 12;
    if (titleHit && words.every((w) => new RegExp(`\\b${w.replace(/[.+#]/g, '\\$&')}`).test(title))) score += 8;
    out.push({
      type: 'lesson', id: l.id, to: `/lesson/${l.id}`, title: l.title,
      context: `${l.course.title} › ${l.module.title}`,
      snippet: doc ? makeSnippet(doc.text, words, doc.snippet) : undefined,
      track: l.course.track, available: l.status !== 'planned', score,
    });
  }

  for (const q of questions) {
    const hay = norm(q.question + ' ' + q.answerHtml);
    if (!all(hay)) continue;
    const ref = idx.lessonById.get(q.lessonId);
    out.push({
      type: 'question', id: q.id, to: `/lesson/${q.lessonId}#${q.id}`, title: q.question.replace(/<[^>]+>/g, ''),
      context: `${q.level} · ${ref?.title ?? ''}`, snippet: makeSnippet(norm(q.answerHtml).replace(/\s+/g, ' '), words, ''),
      track: ref?.course.track ?? '', available: true, score: all(norm(q.question)) ? 60 : 30,
    });
  }
  return out.sort((a, b) => b.score - a.score);
}

export function highlight(text: string, query: string) {
  const words = tokens(query).filter((w) => w.length > 1);
  if (!words.length) return [text];
  const re = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\#]/g, '\\$&')).join('|')})`, 'ig');
  return text.split(re);
}
