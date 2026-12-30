import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useAsync, useCatalog } from '../hooks/useData';
import { loadLesson, pad2, type LessonRef } from '../services/data';
import { useLearning, type Width } from '../features/learning-store';
import { isOutdated, moduleProgress } from '../features/progress';
import { LessonBody, visibleSections } from '../components/LessonContent';
import { Crumbs, ErrorBox, Loading, ProgressBar, StatusBadge } from '../components/ui';
import { Icon } from '../components/Icon';
import type { Lesson } from '../types';
import NotFound from './NotFound';

function useReadingProgress(dep: unknown) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? h.scrollTop / max : 0);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, [dep]);
  return p;
}

function ReadingBar({ dep }: { dep: unknown }) {
  const progress = useReadingProgress(dep);
  return (
    <div className="reading-bar" aria-hidden>
      <span style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!ids.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: '-80px 0px -65% 0px' },
    );
    const t = setTimeout(() => ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); }), 50);
    return () => {
      clearTimeout(t);
      obs.disconnect();
    };
  }, [ids.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  return active;
}

export default function LessonPage() {
  const { lessonId = '' } = useParams();
  const idx = useCatalog();
  const ref = idx.lessonById.get(lessonId);
  if (!ref) return <NotFound what="lesson" />;
  return <LessonView key={lessonId} refL={ref} />;
}

function LessonView({ refL }: { refL: LessonRef }) {
  const idx = useCatalog();
  const nav = useNavigate();
  const loc = useLocation();
  const L = useLearning();
  const { state, setSetting, toggleComplete, toggleBookmark, visit, setNote } = L;
  const { settings } = state;
  const planned = refL.status === 'planned';
  const res = useAsync<Lesson | null>(() => (planned ? Promise.resolve(null) : loadLesson(refL.id)), [refL.id]);
  const lesson = res.data;
  const mode = settings.mode;
  const [toast, setToast] = useState('');
  const [noteDraft, setNoteDraft] = useState(state.notes[refL.id]?.text || '');

  const list = idx.courseLessons.get(refL.course.id)!;
  const prev = list[refL.index - 1];
  const next = list[refL.index + 1];
  const prevModule = refL.course.modules[refL.moduleIndex - 1];
  const nextModule = refL.course.modules[refL.moduleIndex + 1];
  const nextAvailable = useMemo(() => idx.ordered.slice(refL.globalIndex + 1).find((l) => l.status !== 'planned'), [idx, refL]);
  const done = !!state.completed[refL.id];
  const bookmarked = !!state.bookmarks[refL.id];
  const outdated = lesson ? isOutdated(state, refL.id, lesson.version) : false;
  const sections = lesson ? visibleSections(lesson, mode) : [];
  const active = useActiveSection(sections.map((s) => s.id));
  const mp = moduleProgress(refL.module, state);

  useEffect(() => {
    visit(refL.id);
    document.title = `${refL.title} · BharathYadav`;
    return () => {
      document.title = 'BharathYadav · AI + Data Engineering';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refL.id]);

  // Scroll to #section or #question after content loads.
  useEffect(() => {
    if (!lesson || !loc.hash) return;
    const t = setTimeout(() => document.getElementById(decodeURIComponent(loc.hash.slice(1)))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    return () => clearTimeout(t);
  }, [lesson, loc.hash]);

  // Keyboard: N / P / M / I
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.ctrlKey || e.metaKey || e.altKey || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName)) return;
      const k = e.key.toLowerCase();
      if (k === 'n' && next) nav(`/lesson/${next.id}`);
      else if (k === 'p' && prev) nav(`/lesson/${prev.id}`);
      else if (k === 'm' && !planned) toggleComplete(refL.id, lesson?.version || refL.version);
      else if (k === 'i' && !planned) setSetting('mode', mode === 'learning' ? 'interview' : 'learning');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev, planned, lesson, mode, nav, refL, setSetting, toggleComplete]);

  const flash = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(''), 1800);
  };
  const copyLink = (sectionId: string) => {
    const url = `${location.origin}${location.pathname}#/lesson/${refL.id}#${sectionId}`;
    navigator.clipboard?.writeText(url).then(() => flash('Section link copied'), () => flash(url));
  };
  const goSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    nav({ hash: id }, { replace: true });
  };

  // Called as a plain function (not <LessonPanel/>) so it is never remounted.
  const panel = LessonPanel({ lesson, refL, sections: sections.map((s) => ({ id: s.id, title: s.title })), active, onGo: goSection, done, bookmarked, planned });

  return (
    <div className={`lesson-layout${settings.panelCollapsed ? ' panel-collapsed' : ''}`}>
      <ReadingBar dep={lesson} />
      <article className={`reader w-${settings.width}`} aria-labelledby="lesson-title">
        <Crumbs
          items={[
            { to: '/courses', label: 'Courses' },
            { to: `/course/${refL.course.id}`, label: `${pad2(refL.course.number)} · ${refL.course.title}` },
            { to: `/course/${refL.course.id}#${refL.module.id}`, label: `M${refL.moduleIndex + 1} · ${refL.module.title}` },
          ]}
        />
        <header className="lesson-head">
          <p className="eyebrow">
            {refL.course.title} · Module {refL.moduleIndex + 1}: {refL.module.title} · Topic {refL.index + 1} of {list.length}
          </p>
          <h1 id="lesson-title">{refL.title}</h1>
          <div className="meta-row">
            <StatusBadge status={refL.status} sample={refL.sample} />
            {lesson && (
              <>
                <span className="chip"><Icon name="layers" size={13} /> {lesson.difficulty}</span>
                <span className="chip"><Icon name="clock" size={13} /> {lesson.readingTime} min read</span>
                <span className="chip" title="Content version">v{lesson.version} · updated {lesson.updated}</span>
              </>
            )}
            {done && <span className="chip chip-ok"><Icon name="check" size={13} /> Completed</span>}
          </div>
          <div className="module-progress">
            <ProgressBar value={mp.pct} small label="Module progress" />
            <small className="muted">Module progress: {mp.done} of {mp.total} completed</small>
          </div>
          {!planned && (
            <div className="lesson-toolbar" role="toolbar" aria-label="Reading options">
              <div className="seg" role="group" aria-label="Mode">
                <button aria-pressed={mode === 'learning'} onClick={() => setSetting('mode', 'learning')}><Icon name="book" size={15} /> Learning</button>
                <button aria-pressed={mode === 'interview'} onClick={() => setSetting('mode', 'interview')}><Icon name="mic" size={15} /> Interview</button>
              </div>
              <div className="seg" role="group" aria-label="Font size">
                <button onClick={() => setSetting('fontSize', Math.max(15, settings.fontSize - 1))} aria-label="Smaller text" disabled={settings.fontSize <= 15}>A−</button>
                <button onClick={() => setSetting('fontSize', Math.min(21, settings.fontSize + 1))} aria-label="Larger text" disabled={settings.fontSize >= 21}>A+</button>
              </div>
              <label className="select-wrap">
                <span className="sr-only">Reading width</span>
                <Icon name="width" size={15} />
                <select value={settings.width} onChange={(e) => setSetting('width', e.target.value as Width)} aria-label="Reading width">
                  <option value="narrow">Narrow</option>
                  <option value="normal">Normal</option>
                  <option value="wide">Wide</option>
                </select>
              </label>
              <button className="icon-btn only-desktop" onClick={() => setSetting('panelCollapsed', !settings.panelCollapsed)} aria-label={settings.panelCollapsed ? 'Show lesson panel' : 'Hide lesson panel'} title="Toggle lesson panel">
                <Icon name="panel" />
              </button>
            </div>
          )}
        </header>

        {mode === 'interview' && !planned && (
          <div className="callout callout-tip mode-note">
            <p className="callout-title">Interview Mode</p>
            <p>Showing the interview question, definition, comparisons, troubleshooting, practice questions (answers hidden) and summary. Switch to Learning Mode for the full lesson.</p>
          </div>
        )}
        {outdated && (
          <div className="callout callout-important">
            <p className="callout-title">Updated since you completed it</p>
            <p>You completed v{state.completed[refL.id].version}; this lesson is now v{lesson?.version}. {lesson?.changelog.at(-1)?.note}</p>
          </div>
        )}
        {lesson && lesson.status !== 'published' && (
          <div className="callout callout-warning"><p className="callout-title">{lesson.status === 'draft' ? 'Draft' : 'In review'}</p><p>This lesson is not final yet and may change.</p></div>
        )}

        <details className="mobile-panel only-mobile">
          <summary>Contents & lesson tools</summary>
          {panel}
        </details>

        {planned ? (
          <PlannedLesson refL={refL} nextAvailable={nextAvailable} />
        ) : res.loading ? (
          <Loading label="Loading lesson…" />
        ) : res.error || !lesson ? (
          <ErrorBox message={res.error || 'Lesson not found'} />
        ) : (
          <LessonBody lesson={lesson} mode={mode} onCopyLink={copyLink} />
        )}

        {!planned && lesson && (
          <>
            <div className={`complete-bar${done ? ' is-done' : ''}`}>
              <div>
                <strong>{done ? 'Lesson completed' : 'Finished this lesson?'}</strong>
                <p className="muted small">{done ? `Completed on ${new Date(state.completed[refL.id].at).toLocaleDateString()}` : 'Mark it complete to track your progress (press M).'}</p>
              </div>
              <button className={`btn${done ? ' ghost' : ' primary'}`} onClick={() => toggleComplete(refL.id, lesson.version)} aria-pressed={done}>
                <Icon name="check" size={16} /> {done ? 'Mark incomplete' : 'Mark complete'}
              </button>
            </div>
            <section className="notes" aria-labelledby="notes-h">
              <h2 id="notes-h"><Icon name="edit" size={18} /> My notes</h2>
              <p className="muted small">Saved in this browser only.</p>
              <textarea
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                onBlur={() => setNote(refL.id, noteDraft)}
                placeholder="Write your own summary, doubts or interview points…"
                rows={4}
                aria-label="My notes for this lesson"
              />
              {noteDraft !== (state.notes[refL.id]?.text || '') && (
                <button className="btn sm" onClick={() => { setNote(refL.id, noteDraft); flash('Note saved'); }}>Save note</button>
              )}
            </section>
          </>
        )}

        <nav className="pager" aria-label="Lesson navigation">
          {prev ? (
            <Link to={`/lesson/${prev.id}`} className="pager-card">
              <small><Icon name="left" size={13} /> Previous</small>
              <span>{prev.title}</span>
            </Link>
          ) : <span />}
          {next ? (
            <Link to={`/lesson/${next.id}`} className="pager-card next">
              <small>Next <Icon name="right" size={13} /></small>
              <span>{next.title}</span>
            </Link>
          ) : (
            <Link to={`/course/${refL.course.id}`} className="pager-card next"><small>Done</small><span>Back to course overview</span></Link>
          )}
        </nav>
        <div className="module-nav">
          {prevModule ? <Link to={`/lesson/${prevModule.lessons[0][0]}`}><Icon name="left" size={13} /> Previous module: {prevModule.title}</Link> : <span />}
          <Link to={`/course/${refL.course.id}`}>Course overview</Link>
          {nextModule ? <Link to={`/lesson/${nextModule.lessons[0][0]}`}>Next module: {nextModule.title} <Icon name="right" size={13} /></Link> : <span />}
        </div>
      </article>

      {!settings.panelCollapsed && <aside className="rpanel only-desktop" aria-label="Lesson panel">{panel}</aside>}
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );

  function LessonPanel(p: { lesson: Lesson | null; refL: LessonRef; sections: { id: string; title: string }[]; active: string | null; onGo: (id: string) => void; done: boolean; bookmarked: boolean; planned: boolean }) {
    const prereqs = (p.lesson?.prerequisites || []).map((id) => idx.lessonById.get(id)).filter(Boolean) as LessonRef[];
    const related = (p.lesson?.related || []).map((id) => idx.lessonById.get(id)).filter(Boolean) as LessonRef[];
    return (
      <div className="panel-inner">
        <div className="panel-actions">
          <button className={`btn sm ghost${p.bookmarked ? ' on' : ''}`} onClick={() => toggleBookmark(p.refL.id)} aria-pressed={p.bookmarked}>
            <Icon name="bookmark" size={15} /> {p.bookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>
          {!p.planned && p.lesson && (
            <>
              <Link className="btn sm ghost" to={`/print/lesson/${p.refL.id}`} target="_blank" rel="noopener" title="Opens a print-ready page. Choose “Save as PDF”.">
                <Icon name="download" size={15} /> Notes PDF
              </Link>
              <button className={`btn sm${p.done ? ' ghost on' : ' primary'}`} onClick={() => toggleComplete(p.refL.id, p.lesson!.version)} aria-pressed={p.done}>
                <Icon name="check" size={15} /> {p.done ? 'Completed' : 'Complete'}
              </button>
            </>
          )}
        </div>
        {p.sections.length > 0 && (
          <div className="panel-block">
            <h2 className="panel-h">On this page</h2>
            <ul className="toc">
              {p.sections.map((s) => (
                <li key={s.id}>
                  <button className={p.active === s.id ? 'active' : ''} onClick={() => p.onGo(s.id)} aria-current={p.active === s.id ? 'location' : undefined}>
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        {p.lesson && p.lesson.objectives.length > 0 && (
          <div className="panel-block">
            <h2 className="panel-h">Learning objectives</h2>
            <ul className="ticks">{p.lesson.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
          </div>
        )}
        {prereqs.length > 0 && (
          <div className="panel-block">
            <h2 className="panel-h">Prerequisites</h2>
            <ul className="links">{prereqs.map((r) => <li key={r.id}><Link to={`/lesson/${r.id}`}>{state.completed[r.id] ? '✓ ' : ''}{r.title}</Link></li>)}</ul>
          </div>
        )}
        {related.length > 0 && (
          <div className="panel-block">
            <h2 className="panel-h">Related lessons</h2>
            <ul className="links">{related.map((r) => <li key={r.id}><Link to={`/lesson/${r.id}`}>{r.title}</Link>{r.status === 'planned' && <small className="muted"> · planned</small>}</li>)}</ul>
          </div>
        )}
        {p.lesson && p.lesson.glossary.length > 0 && (
          <div className="panel-block">
            <h2 className="panel-h">Important definitions</h2>
            <dl className="defs">
              {p.lesson.glossary.map((g) => (
                <div key={g.term}><dt>{g.term}</dt><dd>{g.definition}</dd></div>
              ))}
            </dl>
          </div>
        )}
        {p.lesson && p.lesson.changelog.length > 0 && (
          <div className="panel-block">
            <h2 className="panel-h">Version history</h2>
            <ul className="links small">{p.lesson.changelog.map((c) => <li key={c.version}><strong>v{c.version}</strong> · {c.date} — {c.note}</li>)}</ul>
          </div>
        )}
      </div>
    );
  }
}

function PlannedLesson({ refL, nextAvailable }: { refL: LessonRef; nextAvailable?: LessonRef }) {
  return (
    <div className="planned-card">
      <Icon name="clock" size={28} />
      <h2>This lesson is planned</h2>
      <p>
        <strong>{refL.title}</strong> is part of the approved structure of <em>{refL.course.title}</em>, Module {refL.moduleIndex + 1}: {refL.module.title}. Its full content has not been
        written yet, so nothing is shown here instead of placeholder text.
      </p>
      <p className="muted small">
        When published, it will follow the lesson standard: interview question, definition, simple explanation, how it works internally, visuals, real example, code where relevant,
        interview questions and practice.
      </p>
      {nextAvailable && (
        <Link className="btn primary" to={`/lesson/${nextAvailable.id}`}>
          Next available lesson: {nextAvailable.title} <Icon name="right" size={15} />
        </Link>
      )}
    </div>
  );
}
