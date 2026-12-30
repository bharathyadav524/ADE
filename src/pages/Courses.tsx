import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCatalog } from '../hooks/useData';
import { useLearning } from '../features/learning-store';
import { courseProgress } from '../features/progress';
import { levelBucket, pad2 } from '../services/data';
import { Empty, PageHeader, ProgressBar } from '../components/ui';

export default function Courses() {
  const idx = useCatalog();
  const { state } = useLearning();
  const [sp, setSp] = useSearchParams();
  const f = { track: sp.get('track') || '', level: sp.get('level') || '', tech: sp.get('tech') || '', status: sp.get('status') || '' };
  const set = (k: string, v: string) => {
    const n = new URLSearchParams(sp);
    if (v) n.set(k, v);
    else n.delete(k);
    setSp(n, { replace: true });
  };
  const techs = useMemo(() => [...new Set(idx.courses.flatMap((c) => c.technologies))].sort(), [idx]);

  const list = idx.courses
    .map((c) => ({ c, p: courseProgress(c, state) }))
    .filter(({ c, p }) =>
      (!f.track || c.track === f.track) &&
      (!f.level || levelBucket(c.level).includes(f.level)) &&
      (!f.tech || c.technologies.includes(f.tech)) &&
      (!f.status || p.status === f.status),
    );

  return (
    <div className="page">
      <PageHeader eyebrow="Catalog" title="All courses">
        {idx.totals.courses} courses across {idx.totals.tracks} tracks · {idx.totals.modules} modules · {idx.totals.topics.toLocaleString()} topics.
      </PageHeader>
      <div className="filters" role="search" aria-label="Filter courses">
        <label>Track
          <select value={f.track} onChange={(e) => set('track', e.target.value)}>
            <option value="">All tracks</option>
            {idx.tracks.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        </label>
        <label>Difficulty
          <select value={f.level} onChange={(e) => set('level', e.target.value)}>
            <option value="">All levels</option>
            <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
          </select>
        </label>
        <label>Technology
          <select value={f.tech} onChange={(e) => set('tech', e.target.value)}>
            <option value="">All technologies</option>
            {techs.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label>My status
          <select value={f.status} onChange={(e) => set('status', e.target.value)}>
            <option value="">Any</option>
            <option value="not-started">Not started</option>
            <option value="in-progress">In progress</option>
            <option value="completed">Completed</option>
          </select>
        </label>
        {(f.track || f.level || f.tech || f.status) && <button className="btn sm ghost" onClick={() => setSp({}, { replace: true })}>Clear filters</button>}
      </div>
      <p className="muted small" aria-live="polite">{list.length} course{list.length === 1 ? '' : 's'}</p>

      {list.length === 0 ? (
        <Empty title="No courses match these filters" />
      ) : (
        idx.tracks.map((t) => {
          const items = list.filter((x) => x.c.track === t.id);
          if (!items.length) return null;
          return (
            <section key={t.id} className="block">
              <div className="block-head"><h2>{t.title}</h2><span className="muted small">{t.description}</span></div>
              <div className="grid course-grid">
                {items.map(({ c, p }) => (
                  <article key={c.id} className="card course-card">
                    <div className="course-card-top">
                      <span className="course-badge">Course {pad2(c.number)}</span>
                      <span className={`syl syl-${c.syllabusStatus}`} title="Syllabus status">Syllabus: {c.syllabusStatus === 'drafted' ? 'Drafted' : c.syllabusStatus === 'approved' ? 'Approved' : 'Proposed'}</span>
                    </div>
                    <h3><Link to={`/course/${c.id}`} className="stretched">{c.title}</Link></h3>
                    <p className="muted small">{c.description}</p>
                    <div className="tags">{c.technologies.slice(0, 4).map((x) => <span key={x} className="tag">{x}</span>)}</div>
                    <dl className="course-facts">
                      <div><dt>Level</dt><dd>{c.level}</dd></div>
                      <div><dt>Modules</dt><dd>{c.modules.length}</dd></div>
                      <div><dt>Topics</dt><dd>{p.total}</dd></div>
                      <div><dt>Available</dt><dd>{p.available}</dd></div>
                    </dl>
                    <div className="card-foot">
                      <ProgressBar value={p.pct} small label={`${c.title} progress`} />
                      <small className="muted">{p.done} of {p.total} completed</small>
                      <span className="btn sm primary">{p.status === 'not-started' ? 'Start' : p.status === 'completed' ? 'Review' : 'Continue'}</span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}
