import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCatalog } from '../hooks/useData';
import { useLearning } from '../features/learning-store';
import { courseProgress, moduleProgress } from '../features/progress';
import { pad2 } from '../services/data';
import { Icon } from './Icon';
import { StatusDot } from './ui';

/**
 * Track → Course → Module → Lesson tree.
 * Only expanded branches render their children, so 2,400+ topics stay fast.
 */
export const Sidebar = memo(function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const idx = useCatalog();
  const { state, setExpanded, expandMany } = useLearning();
  const loc = useLocation();
  const activeId = loc.pathname.startsWith('/lesson/') ? loc.pathname.split('/')[2] : null;
  const activeCourse = loc.pathname.startsWith('/course/') ? loc.pathname.split('/')[2] : null;
  const [filter, setFilter] = useState('');
  const navRef = useRef<HTMLElement>(null);

  // Auto-expand the path to the current lesson / course.
  useEffect(() => {
    const ref = activeId ? idx.lessonById.get(activeId) : null;
    if (ref) expandMany([ref.course.track, ref.course.id, ref.module.id]);
    else if (activeCourse && idx.courseById.get(activeCourse)) expandMany([idx.courseById.get(activeCourse)!.track, activeCourse]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId, activeCourse]);

  useEffect(() => {
    if (!activeId) return;
    const t = setTimeout(() => navRef.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' }), 60);
    return () => clearTimeout(t);
  }, [activeId, state.expanded]);

  const results = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (q.length < 2) return null;
    const words = q.split(/\s+/);
    return idx.ordered.filter((l) => words.every((w) => l.title.toLowerCase().includes(w))).slice(0, 60);
  }, [filter, idx]);

  const open = (id: string) => !!state.expanded[id];
  const toggle = (id: string) => setExpanded(id, !open(id));

  return (
    <nav className="sidebar-nav" aria-label="Course navigation" ref={navRef}>
      <div className="sidebar-filter">
        <Icon name="search" size={15} />
        <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Filter topics…" aria-label="Filter topics in navigation" />
        {filter && (
          <button className="icon-btn xs" onClick={() => setFilter('')} aria-label="Clear filter">
            <Icon name="x" size={14} />
          </button>
        )}
      </div>

      {results ? (
        <ul className="tree flat">
          {results.length === 0 && <li className="muted pad">No topics match “{filter}”.</li>}
          {results.map((l) => (
            <li key={l.id}>
              <Link to={`/lesson/${l.id}`} className="tree-lesson" aria-current={l.id === activeId ? 'page' : undefined} onClick={onNavigate}>
                <StatusDot status={l.status} done={!!state.completed[l.id]} />
                <span>
                  {l.title}
                  <small className="muted block">C{pad2(l.course.number)} · {l.module.title}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="tree" role="tree">
          {idx.tracks.map((t, ti) => (
            <li key={t.id} role="treeitem" aria-expanded={open(t.id)}>
              <button className="tree-track" onClick={() => toggle(t.id)}>
                <Icon name="chevron" size={14} className={`chev${open(t.id) ? ' open' : ''}`} />
                <span className="track-num">{ti + 1}</span>
                <span className="grow">{t.title}</span>
              </button>
              {open(t.id) && (
                <ul role="group">
                  {t.courses.map((cid) => {
                    const c = idx.courseById.get(cid)!;
                    const cp = courseProgress(c, state);
                    return (
                      <li key={cid} role="treeitem" aria-expanded={open(cid)}>
                        <div className={`tree-course${activeCourse === cid ? ' active' : ''}`}>
                          <button className="icon-btn xs" onClick={() => toggle(cid)} aria-label={`${open(cid) ? 'Collapse' : 'Expand'} ${c.title}`}>
                            <Icon name="chevron" size={14} className={`chev${open(cid) ? ' open' : ''}`} />
                          </button>
                          <Link to={`/course/${cid}`} onClick={onNavigate} className="grow">
                            <span className="course-num">{pad2(c.number)}</span> {c.title}
                          </Link>
                          {cp.done > 0 && <span className="count" title={`${cp.done} of ${cp.total} completed`}>{cp.done}/{cp.total}</span>}
                        </div>
                        {open(cid) && (
                          <ul role="group">
                            {c.modules.map((m, mi) => {
                              const mp = moduleProgress(m, state);
                              return (
                                <li key={m.id} role="treeitem" aria-expanded={open(m.id)}>
                                  <button className="tree-module" onClick={() => toggle(m.id)}>
                                    <Icon name="chevron" size={13} className={`chev${open(m.id) ? ' open' : ''}`} />
                                    <span className="grow">
                                      <span className="muted">M{mi + 1}</span> {m.title}
                                    </span>
                                    <span className="count" title={`${mp.done} completed · ${mp.available} available · ${mp.total} topics`}>
                                      {mp.done}/{mp.total}
                                    </span>
                                  </button>
                                  {open(m.id) && (
                                    <ul role="group">
                                      {m.lessons.map(([id, title, status]) => (
                                        <li key={id}>
                                          <Link
                                            to={`/lesson/${id}`}
                                            className={`tree-lesson${status === 'planned' ? ' is-planned' : ''}`}
                                            aria-current={id === activeId ? 'page' : undefined}
                                            onClick={onNavigate}
                                          >
                                            <StatusDot status={status} done={!!state.completed[id]} />
                                            <span>{title}</span>
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
      <div className="sidebar-legend" aria-label="Legend">
        <span><StatusDot status="published" done={false} /> Available</span>
        <span><StatusDot status="planned" done={false} /> Planned</span>
        <span><StatusDot status="published" done /> Completed</span>
      </div>
    </nav>
  );
});
