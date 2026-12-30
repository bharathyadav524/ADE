import { Link, useParams } from 'react-router-dom';
import { useAsync, useCatalog } from '../hooks/useData';
import { loadProjects } from '../services/data';
import { Crumbs, Loading, StatusBadge } from '../components/ui';
import { Icon } from '../components/Icon';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { projectId = '' } = useParams();
  const idx = useCatalog();
  const data = useAsync(loadProjects, []);
  if (data.loading || !data.data) return <div className="page"><Loading /></div>;
  const p = data.data.projects.find((x) => x.id === projectId);
  if (!p) return <NotFound what="project" />;
  const c = idx.courseById.get(p.courseId)!;
  const available = p.status !== 'planned';

  return (
    <div className="page narrow">
      <Crumbs items={[{ to: '/projects', label: 'Projects' }, { to: `/projects?course=${c.id}`, label: c.title }, { label: p.title }]} />
      <header className="page-header">
        <p className="eyebrow">{p.category} project · {c.title}</p>
        <h1>{p.title}</h1>
        <div className="meta-row"><StatusBadge status={p.status} /></div>
      </header>
      {!available && (
        <div className="callout callout-note">
          <p className="callout-title">Planned project</p>
          <p>This project is part of the approved structure. Its write-up, code and tests have not been created yet, so no results or completion claims are shown.</p>
        </div>
      )}
      <section className="block">
        <h2>Project structure</h2>
        <p className="muted small">Every project on this platform is documented with these parts.</p>
        <ol className="standard-list">
          {data.data.standard.map((s) => (
            <li key={s}><span className="grow">{s}</span><small className="muted">{available ? 'See lesson' : 'Planned'}</small></li>
          ))}
        </ol>
      </section>
      <Link className="btn primary" to={`/lesson/${p.id}`}><Icon name="book" size={16} /> Open project lesson</Link>
    </div>
  );
}
