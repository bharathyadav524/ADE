import { Link, useSearchParams } from 'react-router-dom';
import { useAsync, useCatalog } from '../hooks/useData';
import { loadInterview, pad2 } from '../services/data';
import { useLearning } from '../features/learning-store';
import { QuestionCard, useRichContent } from '../components/LessonContent';
import { Empty, Loading, PageHeader, StatusDot } from '../components/ui';
import { Icon } from '../components/Icon';

const LEVELS = ['Basic', 'Intermediate', 'Advanced', 'Follow-up'];
const TYPES = ['Definition', 'Conceptual', 'Comparison', 'Internal working', 'Coding', 'Architecture', 'Troubleshooting', 'Scenario-based', 'Production engineering'];

export default function Interview() {
  const idx = useCatalog();
  const { state } = useLearning();
  const [sp, setSp] = useSearchParams();
  const data = useAsync(loadInterview, []);
  const tab = sp.get('tab') || 'answered';
  const f = { course: sp.get('course') || '', level: sp.get('level') || '', type: sp.get('type') || '', show: sp.get('show') || '' };
  const set = (k: string, v: string) => {
    const n = new URLSearchParams(sp);
    if (v) n.set(k, v);
    else n.delete(k);
    setSp(n, { replace: true });
  };
  const ref = useRichContent([data.data, sp.toString()]);

  const items = (data.data || []).filter(
    (q) =>
      (!f.course || q.courseId === f.course) && (!f.level || q.level === f.level) && (!f.type || q.type === f.type) &&
      (!f.show || (f.show === 'practiced' ? state.practiced[q.id] : f.show === 'todo' ? !state.practiced[q.id] : state.questionBookmarks[q.id])),
  );
  const bankCourse = idx.courseById.get(f.course || 'c12')!;

  return (
    <div className="page">
      <PageHeader eyebrow="Interview preparation" title="Interview workspace">
        Practise technical questions by course, difficulty, question type and experience level. Questions come from the same lessons you study — one source, two modes.
      </PageHeader>
      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'answered'} onClick={() => set('tab', '')}>Answered questions {data.data && <span className="count">{data.data.length}</span>}</button>
        <button role="tab" aria-selected={tab === 'bank'} onClick={() => set('tab', 'bank')}>Syllabus question bank <span className="count">{idx.totals.topics.toLocaleString()}</span></button>
      </div>

      <div className="filters">
        <label>Course
          <select value={f.course} onChange={(e) => set('course', e.target.value)}>
            <option value="">{tab === 'bank' ? 'Choose a course' : 'All courses'}</option>
            {idx.courses.map((c) => <option key={c.id} value={c.id}>{pad2(c.number)} · {c.title}</option>)}
          </select>
        </label>
        {tab === 'answered' && (
          <>
            <label>Difficulty<select value={f.level} onChange={(e) => set('level', e.target.value)}><option value="">All</option>{LEVELS.map((x) => <option key={x}>{x}</option>)}</select></label>
                        <label>Type<select value={f.type} onChange={(e) => set('type', e.target.value)}><option value="">All</option>{TYPES.map((x) => <option key={x}>{x}</option>)}</select></label>
            <label>Show<select value={f.show} onChange={(e) => set('show', e.target.value)}><option value="">All</option><option value="todo">Not practiced</option><option value="practiced">Practiced</option><option value="saved">Saved</option></select></label>
          </>
        )}
      </div>

      {tab === 'answered' ? (
        data.loading ? <Loading /> : items.length === 0 ? (
          <Empty icon="mic" title="No answered questions match">
            Answered questions appear here as lessons are published. Try another filter, or open the <button className="linklike" onClick={() => set('tab', 'bank')}>syllabus question bank</button>.
          </Empty>
        ) : (
          <div ref={ref} className="qlist wide">
            <p className="muted small" aria-live="polite">{items.length} question{items.length === 1 ? '' : 's'} · answers hidden until you reveal them</p>
            {items.map((q) => {
              const l = idx.lessonById.get(q.lessonId)!;
              return (
                <QuestionCard
                  key={q.id}
                  q={q}
                  hidden
                  lessonLink={<Link className="btn sm ghost" to={`/lesson/${q.lessonId}`}><Icon name="book" size={15} /> Full lesson: {l.title}</Link>}
                />
              );
            })}
            <p className="muted small"><Link to={`/print/interview/${f.course || 'all'}`} target="_blank" rel="noopener"><Icon name="download" size={13} /> Download these questions as PDF</Link></p>
          </div>
        )
      ) : (
        <section className="block">
          <p className="muted small">Every syllabus topic is written as an interview question. Answers become available as each lesson is published.</p>
          <h2>{pad2(bankCourse.number)} · {bankCourse.title}</h2>
          {bankCourse.modules.map((m, mi) => (
            <details key={m.id} className="bank-module" open={mi === 0}>
              <summary>Module {mi + 1}: {m.title} <span className="count">{m.lessons.length}</span></summary>
              <ol>
                {m.lessons.map(([id, title, status]) => (
                  <li key={id}>
                    <Link to={`/lesson/${id}`} className={status === 'planned' ? 'is-planned' : ''}>
                      <StatusDot status={status} done={!!state.completed[id]} /> {title}
                      {status === 'planned' && <small className="muted"> · answer planned</small>}
                    </Link>
                  </li>
                ))}
              </ol>
            </details>
          ))}
        </section>
      )}
    </div>
  );
}
