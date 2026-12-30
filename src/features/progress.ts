import type { Course, Module } from '../types';
import type { LearningState } from './learning-store';

export function moduleProgress(m: Module, s: LearningState) {
  const total = m.lessons.length;
  const available = m.lessons.filter((l) => l[2] !== 'planned').length;
  const done = m.lessons.filter((l) => s.completed[l[0]]).length;
  return { total, available, done, pct: total ? done / total : 0 };
}

export function courseProgress(c: Course, s: LearningState) {
  let total = 0, available = 0, done = 0;
  for (const m of c.modules) {
    const p = moduleProgress(m, s);
    total += p.total;
    available += p.available;
    done += p.done;
  }
  const started = done > 0 || c.modules.some((m) => m.lessons.some((l) => s.recent.some((r) => r.id === l[0])));
  return { total, available, done, pct: total ? done / total : 0, started, status: done === total ? 'completed' : started ? 'in-progress' : 'not-started' };
}

/** Lesson was completed on an older version than the current one. */
export const isOutdated = (s: LearningState, id: string, version: string) => {
  const c = s.completed[id];
  return !!(c && version && c.version && c.version !== version);
};
