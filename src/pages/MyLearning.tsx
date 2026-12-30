import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAsync, useCatalog } from '../hooks/useData';
import { loadInterview, pad2 } from '../services/data';
import { useLearning } from '../features/learning-store';
import { courseProgress, isOutdated } from '../features/progress';
import { Empty, PageHeader, ProgressBar } from '../components/ui';
import { Icon } from '../components/Icon';

const fmt = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

export default function MyLearning() {
  const idx = useCatalog();
  const L = useLearning();
  const { state } = L;
  const qs = useAsync(loadInterview, []);
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');
  const lesson = (id: string) => idx.lessonById.get(id);

  const active = idx.courses.map((c) => ({ c, p: courseProgress(c, state) })).filter((x) => x.p.started);
  const completed = Object.entries(state.completed).sort((a, b) => b[1].at.localeCompare(a[1].at));
  const inProgress = state.recent.filter((r) => !state.completed[r.id] && lesson(r.id)?.status !== 'planned').slice(0, 8);
  const bookmarks = Object.entries(state.bookmarks).sort((a, b) => b[1].localeCompare(a[1]));
  const savedQs = (qs.data || []).filter((q) => state.questionBookmarks[q.id]);
  const notes = Object.entries(state.notes).sort((a, b) => b[1].at.localeCompare(a[1].at));
  const history = completed.reduce<Record<string, string[]>>((acc, [id, v]) => {
    const d = v.at.slice(0, 10);
    (acc[d] ||= []).push(id);
    return acc;
  }, {});

  const exportData = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `bharathyadav-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const importData = async (f: File) => {
    try {
      L.importState(await f.text());
      setMsg('Progress imported.');
    } catch (e) {
      setMsg((e as Error).message);
    }
  };

  return (
    <div className="page">
      <PageHeader eyebrow="Personal" title="My Learning">
        Your progress, bookmarks and notes are saved <strong>in this browser only</strong>. They do not sync between devices — use Export / Import to move them.
      </PageHeader>

      <section className="stats small-stats">
        <div><strong>{completed.length}</strong><span>lessons completed</span></div>
        <div><strong>{active.length}</strong><span>courses started</span></div>
        <div><strong>{bookmarks.length}</strong><span>bookmarks</span></div>
        <div><strong>{Object.keys(state.practiced).length}</strong><span>questions practiced</span></div>
        <div><strong>{notes.length}</strong><span>notes</span></div>
      </section>

      <div className="two-col">
        <section className="block">
          <h2>Continue learning</h2>
          {inProgress.length === 0 ? <Empty title="Nothing in progress">Open any available lesson to start. <Link to="/lesson/c01-t001">Start with “What is a Computer?”</Link></Empty> : (
            <ul className="item-list">
              {inProgress.map((r) => {
                const l = lesson(r.id);
                return l && <li key={r.id}><Link to={`/lesson/${r.id}`}><Icon name="book" size={15} /> <span className="grow">{l.title}<small className="muted block">{l.course.title} · viewed {fmt(r.at)}</small></span></Link></li>;
              })}
            </ul>
          )}
          <h2>Course progress</h2>
          {active.length === 0 ? <p className="muted">No courses started yet.</p> : (
            <ul className="item-list">
              {active.map(({ c, p }) => (
                <li key={c.id}>
                  <Link to={`/course/${c.id}`}>
                    <span className="grow">{pad2(c.number)} · {c.title}<small className="muted block">{p.done} of {p.total} completed</small></span>
                    <ProgressBar value={p.pct} small label={`${c.title} progress`} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <h2>Completed lessons</h2>
          {completed.length === 0 ? <p className="muted">None yet.</p> : (
            <ul className="item-list">
              {completed.map(([id, v]) => {
                const l = lesson(id);
                return l && (
                  <li key={id}>
                    <Link to={`/lesson/${id}`}>
                      <Icon name="check" size={15} /> <span className="grow">{l.title}<small className="muted block">{fmt(v.at)} · v{v.version}{isOutdated(state, id, l.version) && <strong className="warn-text"> · updated to v{l.version}</strong>}</small></span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
          <h2>Learning history</h2>
          {Object.keys(history).length === 0 ? <p className="muted">Your completion history will appear here.</p> : (
            <ul className="history">
              {Object.entries(history).map(([d, ids]) => (
                <li key={d}><strong>{fmt(d)}</strong> — completed {ids.length} lesson{ids.length > 1 ? 's' : ''}: {ids.map((i) => lesson(i)?.title).filter(Boolean).join(', ')}</li>
              ))}
            </ul>
          )}
        </section>

        <section className="block">
          <h2>Bookmarked lessons</h2>
          {bookmarks.length === 0 ? <p className="muted">Use “Bookmark” on any lesson.</p> : (
            <ul className="item-list">{bookmarks.map(([id]) => { const l = lesson(id); return l && <li key={id}><Link to={`/lesson/${id}`}><Icon name="bookmark" size={15} /> <span className="grow">{l.title}<small className="muted block">{l.course.title}</small></span></Link></li>; })}</ul>
          )}
          <h2>Saved questions</h2>
          {savedQs.length === 0 ? <p className="muted">Save questions in Interview Mode.</p> : (
            <ul className="item-list">{savedQs.map((q) => <li key={q.id}><Link to={`/lesson/${q.lessonId}#${q.id}`}><Icon name="mic" size={15} /> <span className="grow" dangerouslySetInnerHTML={{ __html: q.question }} /></Link></li>)}</ul>
          )}
          <h2>Recently viewed</h2>
          {state.recent.length === 0 ? <p className="muted">Nothing yet.</p> : (
            <ul className="item-list">{state.recent.slice(0, 10).map((r) => { const l = lesson(r.id); return l && <li key={r.id}><Link to={`/lesson/${r.id}`}><Icon name="clock" size={15} /> <span className="grow">{l.title}<small className="muted block">{fmt(r.at)}{l.status === 'planned' && ' · planned'}</small></span></Link></li>; })}</ul>
          )}
          <h2>My notes</h2>
          {notes.length === 0 ? <p className="muted">Notes you write at the end of a lesson appear here.</p> : (
            <ul className="item-list">{notes.map(([id, n]) => { const l = lesson(id); return l && <li key={id}><Link to={`/lesson/${id}#notes-h`}><Icon name="edit" size={15} /> <span className="grow">{l.title}<small className="muted block note-preview">{n.text.slice(0, 140)}</small></span></Link></li>; })}</ul>
          )}

          <div className="card data-card">
            <h2 className="panel-h">Your data</h2>
            <div className="btn-row">
              <button className="btn sm" onClick={exportData}><Icon name="download" size={15} /> Export progress</button>
              <button className="btn sm" onClick={() => fileRef.current?.click()}><Icon name="upload" size={15} /> Import</button>
              <button className="btn sm ghost danger" onClick={() => { if (confirm('Delete all progress, bookmarks and notes in this browser?')) { L.reset(); setMsg('Progress reset.'); } }}>Reset</button>
            </div>
            <input ref={fileRef} type="file" accept="application/json" hidden onChange={(e) => e.target.files?.[0] && importData(e.target.files[0])} />
            {msg && <p className="small" role="status">{msg}</p>}
          </div>
        </section>
      </div>
    </div>
  );
}
