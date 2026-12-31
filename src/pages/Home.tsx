import { Link } from 'react-router-dom';
import { useCatalog } from '../hooks/useData';
import { useLearning } from '../features/learning-store';
import { courseProgress } from '../features/progress';
import { loadQuotes, pad2 } from '../services/data';
import { useAsync } from '../hooks/useData';
import { Icon } from '../components/Icon';
import { ProgressBar } from '../components/ui';

const SEQUENCE = [
  { title: 'Foundations', text: 'Computer science, Python, SQL, mathematics', courses: ['c01', 'c02', 'c03', 'c04'] },
  { title: 'AI foundations', text: 'AI, machine learning, deep learning, NLP', courses: ['c05', 'c06', 'c07', 'c08'] },
  { title: 'LLMs & Generative AI', text: 'Transformers, LLMs, GenAI, prompting', courses: ['c09', 'c10', 'c11'] },
  { title: 'Advanced AI engineering', text: 'RAG, agents, fine-tuning, evaluation, LLMOps', courses: ['c12', 'c13', 'c14', 'c15', 'c16'] },
  { title: 'Data engineering', text: 'Pipelines, SQL, Python, modeling, Spark, Delta', courses: ['c17', 'c18', 'c19', 'c20', 'c21', 'c22', 'c23'] },
  { title: 'Azure data engineering', text: 'Azure, storage, ADF, Databricks, streaming, governance', courses: ['c28', 'c29', 'c24', 'c25', 'c26', 'c27'] },
  { title: 'Production engineering', text: 'AI services, search, APIs, containers, CI/CD, design, security', courses: ['c30', 'c31', 'c32', 'c33', 'c34', 'c35', 'c36'] },
  { title: 'Projects & interviews', text: 'Portfolio projects and interview preparation', courses: ['c37', 'c38', 'c39', 'c40'] },
];
const FEATURED = ['c01', 'c02', 'c12', 'c22', 'c24', 'c25'];

const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Consecutive days (ending today or yesterday) on which the learner completed at least one lesson. */
function learningStreak(completed: Record<string, { at: string }>) {
  const days = new Set(Object.values(completed).map((c) => dayKey(new Date(c.at))));
  const d = new Date();
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

function QuoteOfTheDay() {
  const res = useAsync(() => loadQuotes(), []);
  const today = dayKey(new Date());
  const list = res.data || [];
  const q = [...list].reverse().find((x) => x.date <= today) || list[0];
  if (!q) return null;
  return (
    <section className="quote-card" aria-label="Quote of the day">
      <span className="q-label">Quote of the day</span>
      <blockquote>“{q.text}”</blockquote>
      <cite>— {q.author}</cite>
    </section>
  );
}

export default function Home() {
  const idx = useCatalog();
  const { state } = useLearning();
  const last = state.recent.map((r) => idx.lessonById.get(r.id)).find(Boolean);
  const completed = Object.keys(state.completed).length;
  const today = dayKey(new Date());
  const doneToday = Object.values(state.completed).filter((c) => dayKey(new Date(c.at)) === today).length;
  const streak = learningStreak(state.completed);
  const activeCourse = last ? last.course : idx.courseById.get('c01')!;
  const ap = courseProgress(activeCourse, state);

  return (
    <div className="page home">
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">ADE · AI + Data Engineering lessons by Bharath</p>
          <h1>
            Learn how it <em>really</em> works —<br /> from the first bit to production AI.
          </h1>
          <p className="lead">
            Every lesson follows one clear path: <strong>Understand → See → Try → Verify → Troubleshoot → Interview</strong>. {idx.totals.courses} courses, {idx.totals.topics.toLocaleString()} lessons, one place.
          </p>
          <div className="hero-cta">
            {last ? (
              <Link className="btn primary lg" to={`/lesson/${last.id}`}>
                <Icon name="book" /> Continue: {last.title}
              </Link>
            ) : (
              <Link className="btn primary lg" to="/lesson/c01-t001">
                <Icon name="book" /> Start from the beginning
              </Link>
            )}
            <Link className="btn lg" to="/courses">Browse all courses</Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden>
          <div className="stack">
            <div className="stack-card c1"><span>01</span> Computer Fundamentals</div>
            <div className="stack-card c2"><span>12</span> Retrieval-Augmented Generation</div>
            <div className="stack-card c3"><span>22</span> Apache Spark & PySpark</div>
            <div className="stack-card c4"><span>39</span> Interview Preparation</div>
          </div>
        </div>
      </section>

      <QuoteOfTheDay />

      <section className="today-grid" aria-label="Your learning today">
        <div className="today-card"><strong>{doneToday}</strong><span>lessons completed today</span></div>
        <div className={`today-card${streak > 0 ? ' ok' : ''}`}><strong>{streak} {streak === 1 ? 'day' : 'days'}</strong><span>learning streak{streak === 0 ? ' · complete one lesson to start' : ''}</span></div>
        <Link to={`/course/${activeCourse.id}`} className="today-card" style={{ textDecoration: 'none' }}>
          <strong>{ap.done} / {ap.total}</strong>
          <span>{pad2(activeCourse.number)} · {activeCourse.title}</span>
          <ProgressBar value={ap.pct} small label={`${activeCourse.title} progress`} />
        </Link>
      </section>

      <section className="stats" aria-label="Platform statistics">
        <div><strong>{idx.totals.tracks}</strong><span>learning tracks</span></div>
        <div><strong>{idx.totals.courses}</strong><span>courses</span></div>
        <div><strong>{idx.totals.modules}</strong><span>modules</span></div>
        <div><strong>{idx.totals.topics.toLocaleString()}</strong><span>lessons</span></div>
        <div className="mine"><strong>{completed}</strong><span>completed by you</span></div>
      </section>

      <section className="block">
        <div className="block-head">
          <h2>Learning tracks</h2>
          <Link to="/courses">All courses <Icon name="right" size={14} /></Link>
        </div>
        <div className="grid tracks-grid">
          {idx.tracks.map((t, i) => (
            <Link key={t.id} to={`/courses?track=${t.id}`} className="card track-card">
              <span className="track-index">{i + 1}</span>
              <h3>{t.title}</h3>
              <p className="muted">{t.description}</p>
              <small className="card-foot">{t.courses.length} courses</small>
            </Link>
          ))}
        </div>
      </section>


      <section className="block">
        <div className="block-head"><h2>Recommended learning sequence</h2></div>
        <ol className="sequence">
          {SEQUENCE.map((s, i) => (
            <li key={s.title}>
              <span className="seq-num">{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p className="muted small">{s.text}</p>
                <div className="seq-courses">
                  {s.courses.map((cid) => {
                    const c = idx.courseById.get(cid)!;
                    return <Link key={cid} to={`/course/${cid}`} className="pill">{pad2(c.number)} {c.title}</Link>;
                  })}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="block">
        <div className="block-head"><h2>Featured courses</h2></div>
        <div className="grid course-grid">
          {FEATURED.map((cid) => {
            const c = idx.courseById.get(cid)!;
            const p = courseProgress(c, state);
            return (
              <Link key={cid} to={`/course/${cid}`} className="card course-card">
                <span className="course-badge">Course {pad2(c.number)}</span>
                <h3>{c.title}</h3>
                <p className="muted small">{c.description}</p>
                <div className="card-foot">
                  <small>{c.modules.length} modules · {p.total} topics</small>
                  <ProgressBar value={p.pct} small label={`${c.title} progress`} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="block two-up">
        <Link to="/projects" className="card feature-card">
          <Icon name="briefcase" size={26} />
          <h3>Real projects</h3>
          <p className="muted">From a Python ETL pipeline to secure enterprise RAG — each with architecture, code, testing, deployment and interview discussion.</p>
        </Link>
        <Link to="/interview" className="card feature-card yellow">
          <Icon name="mic" size={26} />
          <h3>Interview preparation</h3>
          <p className="muted">Questions by course, difficulty, type and experience — fresher to 4+ years. Reveal answers, mark practiced, jump to the full lesson.</p>
        </Link>
      </section>
    </div>
  );
}
