import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAsync, useCatalog } from '../hooks/useData';
import { loadInterview, loadSearch } from '../services/data';
import { runSearch, type ResultType } from '../features/search';
import { Highlight } from '../components/SearchDialog';
import { Empty, Loading, PageHeader } from '../components/ui';
import { Icon } from '../components/Icon';

const TYPES: { v: '' | ResultType; l: string }[] = [
  { v: '', l: 'All' }, { v: 'lesson', l: 'Lessons' }, { v: 'question', l: 'Interview questions' }, { v: 'module', l: 'Modules' }, { v: 'course', l: 'Courses' },
];

export default function SearchPage() {
  const idx = useCatalog();
  const [sp, setSp] = useSearchParams();
  const q = sp.get('q') || '';
  const [draft, setDraft] = useState(q);
  const type = (sp.get('type') || '') as '' | ResultType;
  const track = sp.get('track') || '';
  const onlyAvailable = sp.get('available') === '1';
  const docs = useAsync(loadSearch, []);
  const qs = useAsync(loadInterview, []);
  const set = (k: string, v: string) => {
    const n = new URLSearchParams(sp);
    if (v) n.set(k, v);
    else n.delete(k);
    setSp(n, { replace: true });
  };

  const all = useMemo(() => (q.trim().length < 2 || !docs.data || !qs.data ? [] : runSearch(idx, docs.data, qs.data, q)), [q, idx, docs.data, qs.data]);
  const results = all.filter((r) => (!type || r.type === type) && (!track || r.track === track) && (!onlyAvailable || r.available));
  const counts = Object.fromEntries(TYPES.map((t) => [t.v, all.filter((r) => !t.v || r.type === t.v).length]));

  return (
    <div className="page">
      <PageHeader eyebrow="Search" title={q ? `Results for “${q}”` : 'Search'} />
      <form className="search-bar" onSubmit={(e) => { e.preventDefault(); set('q', draft.trim()); }} role="search">
        <Icon name="search" />
        <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Search courses, modules, topics, keywords, technologies, interview questions" aria-label="Search" autoFocus />
        <button className="btn primary" type="submit">Search</button>
      </form>
      <div className="filters">
        <div className="seg" role="group" aria-label="Result type">
          {TYPES.map((t) => (
            <button key={t.v} aria-pressed={type === t.v} onClick={() => set('type', t.v)}>{t.l} {q && <span className="count">{counts[t.v]}</span>}</button>
          ))}
        </div>
        <label>Track
          <select value={track} onChange={(e) => set('track', e.target.value)}>
            <option value="">All tracks</option>
            {idx.tracks.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        </label>
        <label className="check"><input type="checkbox" checked={onlyAvailable} onChange={(e) => set('available', e.target.checked ? '1' : '')} /> Available content only</label>
      </div>
      {(docs.loading || qs.loading) && <Loading />}
      {q.trim().length >= 2 && !docs.loading && results.length === 0 && <Empty icon="search" title="No results">Try a shorter or different keyword.</Empty>}
      <ul className="result-list" aria-live="polite">
        {results.slice(0, 200).map((r) => (
          <li key={r.type + r.id}>
            <Link to={r.to} className="result">
              <span className={`hit-type t-${r.type}`}>{r.type}</span>
              <span className="grow">
                <strong><Highlight text={r.title} query={q} /></strong>
                <small className="muted block">{r.context}{!r.available && ' · Planned'}</small>
                {r.snippet && <small className="block snippet"><Highlight text={r.snippet} query={q} /></small>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {results.length > 200 && <p className="muted small">Showing the first 200 of {results.length} results. Add more words to narrow it down.</p>}
    </div>
  );
}
