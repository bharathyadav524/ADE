import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useCatalog } from '../hooks/useData';
import { useLearning } from '../features/learning-store';
import { courseProgress, moduleProgress } from '../features/progress';
import { pad2 } from '../services/data';
import { Crumbs, ProgressBar, StatusDot } from '../components/ui';
import { Icon } from '../components/Icon';
import NotFound from './NotFound';

export default function CourseOverview() {
  const { courseId = '' } = useParams();
  const idx = useCatalog();
  const { state, setExpanded } = useLearning();
  const loc = useLocation();
  const c = idx.courseById.get(courseId);

  useEffect(() => {
    if (!loc.hash) return;
    const id = loc.hash.slice(1);
    setExpanded(`ov-${id}`, true);
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loc.hash, courseId]);
  useEffect(() => {
    if (c) document.title = `${c.title} · BharathYadav`;
  }, [c]);

  if (!c) return <NotFound what="course" />;
  const track = idx.trackById.get(c.track)!;
  const p = courseProgress(c, state);
  const lessons = idx.courseLessons.get(c.id)!;
  const resume = lessons.find((l) => state.recent.some((r) => r.id === l.id) && !state.completed[l.id]) || lessons.find((l) => !state.completed[l.id]) || lessons[0];
  const prereqs = c.prerequisites.map((id) => idx.courseById.get(id)!).filter(Boolean);
  const dependents = idx.courses.filter((x) => x.prerequisites.includes(c.id));
  const sameTrack = track.courses.filter((x) => x !== c.id).map((id) => idx.courseById.get(id)!);
  const projectCourse = ['t3', 't4'].includes(c.track) ? 'c38' : 'c37';
  const interviewCourse = ['t3', 't4'].includes(c.track) ? 'c40' : 'c39';

  return (
    <div className="page course-page">
      <Crumbs items={[{ to: '/courses', label: 'Courses' }, { to: `/courses?track=${track.id}`, label: track.title }, { label: c.title }]} />
      <header className="course-hero">
        <div>
          <p className="eyebrow">Course {pad2(c.number)} · {track.title}</p>
          <h1>{c.title}</h1>
          <p className="lead">{c.description}</p>
          <div className="meta-row">
            <span className="chip"><Icon name="layers" size={13} /> {c.level}</span>
            <span className="chip">{c.modules.length} modules</span>
            <span className="chip">{p.total} topics</span>
            <span className="chip">{p.available} available</span>
            <span className={`syl syl-${c.syllabusStatus}`}>Syllabus: {c.syllabusStatus === 'drafted' ? 'Drafted' : c.syllabusStatus === 'approved' ? 'Approved' : 'Proposed'}</span>
          </div>
          <div className="tags">{c.technologies.map((t) => <Link key={t} to={`/courses?tech=${encodeURIComponent(t)}`} className="tag">{t}</Link>)}</div>
        </div>
        <div className="course-progress-card card">
          <h2 className="panel-h">Your progress</h2>
          <ProgressBar value={p.pct} label="Course progress" />
          <p><strong>{Math.round(p.pct * 100)}%</strong> · {p.done} of {p.total} topics completed</p>
          <Link className="btn primary" to={`/lesson/${resume.id}`}>
            <Icon name="book" size={16} /> {p.started ? 'Continue' : 'Start course'}
          </Link>
          <Link className="btn ghost sm" to={`/interview?course=${c.id}`}><Icon name="mic" size={15} /> Interview questions</Link>
        </div>
      </header>

      <div className="course-grid-2">
        <section className="block">
          <div className="block-head"><h2>Modules & lessons</h2>
            <span className="muted small">
              <button className="linklike" onClick={() => c.modules.forEach((m) => setExpanded(`ov-${m.id}`, true))}>Expand all</button> ·{' '}
              <button className="linklike" onClick={() => c.modules.forEach((m) => setExpanded(`ov-${m.id}`, false))}>Collapse all</button>
            </span>
          </div>
          <ol className="module-list">
            {c.modules.map((m, mi) => {
              const mp = moduleProgress(m, state);
              const open = !!state.expanded[`ov-${m.id}`];
              let start = 0;
              for (let k = 0; k < mi; k++) start += c.modules[k].lessons.length;
              return (
                <li key={m.id} id={m.id} className="module-item">
                  <button className="module-head" onClick={() => setExpanded(`ov-${m.id}`, !open)} aria-expanded={open}>
                    <span className="module-num">{mi + 1}</span>
                    <span className="grow">
                      <strong>{m.title}</strong>
                      <small className="muted block">{mp.total} topics · {mp.available} available · {mp.done} completed</small>
                    </span>
                    <ProgressBar value={mp.pct} small label={`${m.title} progress`} />
                    <Icon name="chevron" size={16} className={`chev${open ? ' open' : ''}`} />
                  </button>
                  {open && (
                    <ol className="lesson-list" start={start + 1}>
                      {m.lessons.map(([id, title, status, sample]) => (
                        <li key={id}>
                          <Link to={`/lesson/${id}`} className={status === 'planned' ? 'is-planned' : ''}>
                            <StatusDot status={status} done={!!state.completed[id]} />
                            <span className="grow">{title}</span>
                            {sample ? <span className="badge badge-sample">Sample</span> : status === 'planned' ? <small className="muted">Planned</small> : null}
                          </Link>
                        </li>
                      ))}
                    </ol>
                  )}
                </li>
              );
            })}
          </ol>
        </section>

        <aside className="course-side">
          <div className="card">
            <h2 className="panel-h">What you will learn</h2>
            <ul className="ticks">{c.modules.map((m) => <li key={m.id}>{m.title}</li>)}</ul>
          </div>
          <div className="card">
            <h2 className="panel-h">Prerequisites</h2>
            {prereqs.length ? (
              <ul className="links">{prereqs.map((x) => <li key={x.id}><Link to={`/course/${x.id}`}>{pad2(x.number)} · {x.title}</Link></li>)}</ul>
            ) : <p className="muted small">None — this is a starting point.</p>}
          </div>
          <div className="card">
            <h2 className="panel-h">Expected outcome</h2>
            <p className="small">{c.description}</p>
          </div>
          {dependents.length > 0 && (
            <div className="card">
              <h2 className="panel-h">Unlocks next</h2>
              <ul className="links">{dependents.map((x) => <li key={x.id}><Link to={`/course/${x.id}`}>{pad2(x.number)} · {x.title}</Link></li>)}</ul>
            </div>
          )}
          <div className="card">
            <h2 className="panel-h">Related courses</h2>
            <ul className="links">{sameTrack.slice(0, 6).map((x) => <li key={x.id}><Link to={`/course/${x.id}`}>{pad2(x.number)} · {x.title}</Link></li>)}</ul>
          </div>
          <div className="card">
            <h2 className="panel-h">Practice</h2>
            <ul className="links">
              <li><Link to={`/projects?course=${projectCourse}`}>Related projects</Link></li>
              <li><Link to={`/interview?course=${c.id}`}>Interview questions for this course</Link></li>
              <li><Link to={`/course/${interviewCourse}`}>{idx.courseById.get(interviewCourse)!.title}</Link></li>
              <li><Link to={`/downloads#${c.id}`}>Download course notes</Link></li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
