import type { Catalog, Course, GlossaryItem, InterviewItem, Lesson, LessonRow, Module, Project, SearchDoc, Track } from '../types';

const BASE = import.meta.env.BASE_URL; // './' – works under any GitHub Pages path
const cache = new Map<string, Promise<unknown>>();

export function fetchJSON<T>(path: string): Promise<T> {
  if (!cache.has(path)) {
    const p = fetch(`${BASE}data/${path}`, { cache: 'no-cache' }).then((r) => {
      if (!r.ok) throw new Error(`Could not load ${path} (HTTP ${r.status})`);
      return r.json();
    });
    p.catch(() => cache.delete(path));
    cache.set(path, p);
  }
  return cache.get(path) as Promise<T>;
}

export const loadLesson = (id: string) => fetchJSON<Lesson>(`lessons/${id}.json`);
export const loadSearch = () => fetchJSON<SearchDoc[]>('search.json');
export const loadInterview = () => fetchJSON<InterviewItem[]>('interview.json');
export const loadGlossary = () => fetchJSON<GlossaryItem[]>('glossary.json');
export interface Quote { date: string; text: string; author: string }
export const loadQuotes = () => fetchJSON<Quote[]>('quotes.json');
export const loadProjects = () => fetchJSON<{ standard: string[]; projects: Project[] }>('projects.json');

export interface LessonRef {
  id: string;
  title: string;
  status: LessonRow[2];
  sample: boolean;
  version: string;
  course: Course;
  module: Module;
  moduleIndex: number;
  /** position inside course (0-based) */
  index: number;
  /** position in whole catalog (0-based) */
  globalIndex: number;
}

export interface CatalogIndex {
  catalog: Catalog;
  tracks: Track[];
  courses: Course[];
  courseById: Map<string, Course>;
  trackById: Map<string, Track>;
  moduleById: Map<string, { module: Module; course: Course; index: number }>;
  lessonById: Map<string, LessonRef>;
  ordered: LessonRef[];
  courseLessons: Map<string, LessonRef[]>;
  totals: { tracks: number; courses: number; modules: number; topics: number; available: number };
}

export const isAvailable = (s: string) => s !== 'planned';

export function indexCatalog(catalog: Catalog): CatalogIndex {
  const courseById = new Map(catalog.courses.map((c) => [c.id, c]));
  const trackById = new Map(catalog.tracks.map((t) => [t.id, t]));
  const moduleById = new Map<string, { module: Module; course: Course; index: number }>();
  const lessonById = new Map<string, LessonRef>();
  const ordered: LessonRef[] = [];
  const courseLessons = new Map<string, LessonRef[]>();
  let modules = 0;
  let available = 0;
  // Order courses by track order, then by course number.
  const courses = catalog.tracks.flatMap((t) => t.courses.map((id) => courseById.get(id)!).filter(Boolean));
  for (const course of courses) {
    const list: LessonRef[] = [];
    course.modules.forEach((module, moduleIndex) => {
      modules++;
      moduleById.set(module.id, { module, course, index: moduleIndex });
      for (const [id, title, status, sample, version] of module.lessons) {
        const ref: LessonRef = { id, title, status, sample: !!sample, version, course, module, moduleIndex, index: list.length, globalIndex: ordered.length };
        if (isAvailable(status)) available++;
        list.push(ref);
        ordered.push(ref);
        lessonById.set(id, ref);
      }
    });
    courseLessons.set(course.id, list);
  }
  return {
    catalog, tracks: catalog.tracks, courses, courseById, trackById, moduleById, lessonById, ordered, courseLessons,
    totals: { tracks: catalog.tracks.length, courses: courses.length, modules, topics: ordered.length, available },
  };
}

let catalogPromise: Promise<CatalogIndex> | null = null;
export function loadCatalog(): Promise<CatalogIndex> {
  if (!catalogPromise) {
    catalogPromise = fetchJSON<Catalog>('catalog.json').then(indexCatalog);
    catalogPromise.catch(() => (catalogPromise = null));
  }
  return catalogPromise;
}

export const pad2 = (n: number) => String(n).padStart(2, '0');
export const courseLabel = (c: Course) => `Course ${pad2(c.number)}`;

export const levelBucket = (level: string): string[] => {
  const l = level.toLowerCase();
  if (l.includes('all')) return ['Beginner', 'Intermediate', 'Advanced'];
  const out: string[] = [];
  if (l.includes('beginner')) out.push('Beginner');
  if (l.includes('intermediate')) out.push('Intermediate');
  if (l.includes('advanced')) out.push('Advanced');
  return out;
};
