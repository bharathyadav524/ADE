import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

/**
 * All personal learning data lives in this browser only (localStorage).
 * It does NOT sync across devices. Use Export/Import on "My Learning" to move it.
 */
export type Theme = 'light' | 'dark';
export type Mode = 'learning' | 'interview';
export type Width = 'narrow' | 'normal' | 'wide';

export interface Settings {
  theme: Theme;
  mode: Mode;
  fontSize: number; // 15..21
  width: Width;
  sidebarCollapsed: boolean;
  panelCollapsed: boolean;
}

export interface LearningState {
  schema: 1;
  completed: Record<string, { at: string; version: string }>;
  bookmarks: Record<string, string>;
  questionBookmarks: Record<string, string>;
  practiced: Record<string, string>;
  recent: { id: string; at: string }[];
  notes: Record<string, { text: string; at: string }>;
  expanded: Record<string, boolean>;
  settings: Settings;
}

const KEY = 'by:v1';
const prefersDark = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches;

export const emptyState = (): LearningState => ({
  schema: 1,
  completed: {},
  bookmarks: {},
  questionBookmarks: {},
  practiced: {},
  recent: [],
  notes: {},
  expanded: {},
  settings: { theme: prefersDark() ? 'dark' : 'light', mode: 'learning', fontSize: 17, width: 'normal', sidebarCollapsed: false, panelCollapsed: false },
});

function sanitize(raw: unknown): LearningState {
  const base = emptyState();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<LearningState>;
  const obj = (v: unknown) => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, never>) : {});
  return {
    schema: 1,
    completed: obj(r.completed),
    bookmarks: obj(r.bookmarks),
    questionBookmarks: obj(r.questionBookmarks),
    practiced: obj(r.practiced),
    recent: Array.isArray(r.recent) ? r.recent.filter((x) => x && typeof x.id === 'string').slice(0, 50) : [],
    notes: obj(r.notes),
    expanded: obj(r.expanded),
    settings: { ...base.settings, ...obj(r.settings) },
  };
}

function read(): { state: LearningState; ok: boolean } {
  try {
    const raw = localStorage.getItem(KEY);
    return { state: raw ? sanitize(JSON.parse(raw)) : emptyState(), ok: true };
  } catch {
    return { state: emptyState(), ok: false };
  }
}

const now = () => new Date().toISOString();
const toggleKey = (rec: Record<string, string>, id: string) => {
  const next = { ...rec };
  if (next[id]) delete next[id];
  else next[id] = now();
  return next;
};

interface Ctx {
  state: LearningState;
  storageOk: boolean;
  setSetting: <K extends keyof Settings>(k: K, v: Settings[K]) => void;
  toggleComplete: (id: string, version: string) => void;
  toggleBookmark: (id: string) => void;
  toggleQuestionBookmark: (id: string) => void;
  togglePracticed: (id: string) => void;
  visit: (id: string) => void;
  setNote: (id: string, text: string) => void;
  setExpanded: (id: string, open: boolean) => void;
  expandMany: (ids: string[]) => void;
  importState: (json: string) => void;
  reset: () => void;
}

const LearningContext = createContext<Ctx | null>(null);

export function LearningProvider({ children }: { children: ReactNode }) {
  const initial = useRef(read());
  const [state, setState] = useState<LearningState>(initial.current.state);
  const [storageOk, setStorageOk] = useState(initial.current.ok);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      if (!storageOk) setStorageOk(true);
    } catch {
      setStorageOk(false);
    }
    document.documentElement.dataset.theme = state.settings.theme;
    document.documentElement.style.setProperty('--reader-size', `${state.settings.fontSize}px`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  // Keep several tabs in sync.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY && e.newValue) {
        try {
          setState(sanitize(JSON.parse(e.newValue)));
        } catch {
          /* ignore */
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const update = useCallback((fn: (s: LearningState) => LearningState) => setState((s) => fn(s)), []);

  const api = useMemo<Ctx>(
    () => ({
      state,
      storageOk,
      setSetting: (k, v) => update((s) => ({ ...s, settings: { ...s.settings, [k]: v } })),
      toggleComplete: (id, version) =>
        update((s) => {
          const completed = { ...s.completed };
          if (completed[id]) delete completed[id];
          else completed[id] = { at: now(), version };
          return { ...s, completed };
        }),
      toggleBookmark: (id) => update((s) => ({ ...s, bookmarks: toggleKey(s.bookmarks, id) })),
      toggleQuestionBookmark: (id) => update((s) => ({ ...s, questionBookmarks: toggleKey(s.questionBookmarks, id) })),
      togglePracticed: (id) => update((s) => ({ ...s, practiced: toggleKey(s.practiced, id) })),
      visit: (id) =>
        update((s) => (s.recent[0]?.id === id ? s : { ...s, recent: [{ id, at: now() }, ...s.recent.filter((r) => r.id !== id)].slice(0, 50) })),
      setNote: (id, text) =>
        update((s) => {
          const notes = { ...s.notes };
          if (text.trim()) notes[id] = { text, at: now() };
          else delete notes[id];
          return { ...s, notes };
        }),
      setExpanded: (id, open) => update((s) => ({ ...s, expanded: { ...s.expanded, [id]: open } })),
      expandMany: (ids) =>
        update((s) => (ids.every((i) => s.expanded[i]) ? s : { ...s, expanded: { ...s.expanded, ...Object.fromEntries(ids.map((i) => [i, true])) } })),
      importState: (json) => {
        const parsed = JSON.parse(json);
        if (!parsed || parsed.schema !== 1) throw new Error('This file is not a BharathYadav progress export.');
        setState(sanitize(parsed));
      },
      reset: () => setState((s) => ({ ...emptyState(), settings: s.settings })),
    }),
    [state, storageOk, update],
  );

  return <LearningContext.Provider value={api}>{children}</LearningContext.Provider>;
}

export function useLearning() {
  const ctx = useContext(LearningContext);
  if (!ctx) throw new Error('useLearning must be used inside <LearningProvider>');
  return ctx;
}
