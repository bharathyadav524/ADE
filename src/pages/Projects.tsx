import { Link, useSearchParams } from 'react-router-dom';
import { useAsync, useCatalog } from '../hooks/useData';
import { loadProjects } from '../services/data';
import { Loading, PageHeader, StatusBadge } from '../components/ui';

export default function Projects() {
  const idx = useCatalog();
  const [sp, setSp] = useSearchParams();
  const course = sp.get('course') || '';
  const data = useAsync(loadProjects, []);
  if (data.loading || !data.data) return <div className="page"><Loading /></div>;
  const groups = ['c37', 'c38'].filter((c) => !course || c === course);

  return (
    <div className="page">
      <PageHeader eyebrow="Project-based learning" title="Projects">
        Portfolio projects from beginner to production level. Every project follows the same {data.data.standard.length}-part project standard.
      </PageHeader>
      <div className="seg" role="group" aria-label="Project area">
        <button aria-pressed={!course} onClick={() => setSp({}, { replace: true })}>All</button>
        <button aria-pressed={course === 'c37'} onClick={() => setSp({ course: 'c37' }, { replace: true })}>AI Engineering</button>
        <button aria-pressed={course === 'c38'} onClick={() => setSp({ course: 'c38' }, { replace: true })}>Data Engineering</button>
      </div>
      {groups.map((cid) => {
        const c = idx.courseById.get(cid)!;
        const list = data.data!.projects.filter((p) => p.courseId === cid);
        const cats = [...new Set(list.map((p) => p.category))];
        return (
          <section key={cid} className="block">
            <div className="block-head"><h2>{c.title}</h2><span className="muted small">{list.length} projects</span></div>
            {cats.map((cat) => (
              <div key={cat} className="project-cat">
                <h3 className="cat-h">{cat}</h3>
                <div className="grid project-grid">
                  {list.filter((p) => p.category === cat).map((p) => (
                    <Link key={p.id} to={`/projects/${p.id}`} className="card project-card">
                      <StatusBadge status={p.status} />
                      <h4>{p.title}</h4>
                      <small className="muted">{cat} · {c.title.replace(' Projects', '')}</small>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </section>
        );
      })}
    </div>
  );
}
