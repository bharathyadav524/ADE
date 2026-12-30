import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAsync, useCatalog } from '../hooks/useData';
import { loadGlossary } from '../services/data';
import { Empty, Loading, PageHeader } from '../components/ui';

export default function Glossary() {
  const idx = useCatalog();
  const data = useAsync(loadGlossary, []);
  const [q, setQ] = useState('');
  if (data.loading || !data.data) return <div className="page"><Loading /></div>;
  const items = data.data.filter((g) => !q || (g.term + ' ' + g.definition).toLowerCase().includes(q.toLowerCase()));
  const letters = [...new Set(items.map((g) => g.term[0].toUpperCase()))];

  return (
    <div className="page narrow">
      <PageHeader eyebrow="Reference" title="Glossary">
        Key technical terms defined in published lessons. It grows automatically as lessons are added.
      </PageHeader>
      <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter terms…" aria-label="Filter glossary" />
      {items.length === 0 && <Empty title="No matching terms" />}
      {letters.map((L) => (
        <section key={L} className="glossary-letter">
          <h2>{L}</h2>
          <dl className="glossary">
            {items.filter((g) => g.term[0].toUpperCase() === L).map((g) => (
              <div key={g.term + g.lessonId}>
                <dt>{g.term}</dt>
                <dd>{g.definition} <Link to={`/lesson/${g.lessonId}`} className="small">— {idx.lessonById.get(g.lessonId)?.title}</Link></dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
