import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCatalog } from '../hooks/useData';
import { pad2 } from '../services/data';
import { PageHeader } from '../components/ui';
import { Icon } from '../components/Icon';

function Dl({ to, n, label }: { to: string; n: number; label: string }) {
  return n > 0 ? (
    <Link className="btn sm" to={to} target="_blank" rel="noopener"><Icon name="download" size={14} /> {label}</Link>
  ) : (
    <span className="btn sm disabled" aria-disabled="true" title="No published content yet">{label}</span>
  );
}

export default function Downloads() {
  const idx = useCatalog();
  const loc = useLocation();
  useEffect(() => {
    if (loc.hash) setTimeout(() => document.getElementById(loc.hash.slice(1))?.scrollIntoView({ block: 'start' }), 60);
  }, [loc.hash]);
  const withContent = idx.courses.filter((c) => c.modules.some((m) => m.lessons.some((l) => l[2] !== 'planned')));

  return (
    <div className="page">
      <PageHeader eyebrow="Resources" title="Downloads">
        Notes are generated from the current lesson content every time you download, so they always match the version on the website. Each download opens a print-ready page —
        choose <strong>Save as PDF</strong> in the print dialog.
      </PageHeader>
      <div className="callout callout-note">
        <p className="callout-title">What is included</p>
        <p>Only written lessons are included. Planned topics are listed in the notes as “not yet available” so you always know what is missing.</p>
      </div>

      <section className="block">
        <div className="block-head"><h2>Interview question collections</h2></div>
        <div className="btn-row">
          <Dl to="/print/interview/all" n={idx.totals.available} label="All answered interview questions (PDF)" />
        </div>
      </section>

      <section className="block">
        <div className="block-head"><h2>Course and module notes</h2><span className="muted small">{withContent.length} of {idx.totals.courses} courses have content so far</span></div>
        <div className="dl-table" role="table" aria-label="Downloads by course">
          {idx.courses.map((c) => {
            const avail = c.modules.reduce((a, m) => a + m.lessons.filter((l) => l[2] !== 'planned').length, 0);
            const total = c.modules.reduce((a, m) => a + m.lessons.length, 0);
            return (
              <details key={c.id} id={c.id} className="dl-course" open={loc.hash === `#${c.id}`}>
                <summary>
                  <span className="grow"><strong>{pad2(c.number)} · {c.title}</strong> <small className="muted">{avail} of {total} lessons available</small></span>
                  <Dl to={`/print/course/${c.id}`} n={avail} label="Course PDF" />
                </summary>
                <ul>
                  {c.modules.map((m, mi) => {
                    const a = m.lessons.filter((l) => l[2] !== 'planned');
                    return (
                      <li key={m.id}>
                        <span className="grow">Module {mi + 1}: {m.title} <small className="muted">{a.length}/{m.lessons.length}</small></span>
                        {a.map((l) => <Dl key={l[0]} to={`/print/lesson/${l[0]}`} n={1} label={`Lesson: ${l[1]}`} />)}
                        <Dl to={`/print/module/${m.id}`} n={a.length} label="Module PDF" />
                      </li>
                    );
                  })}
                </ul>
              </details>
            );
          })}
        </div>
      </section>

      <section className="block">
        <div className="block-head"><h2>Project documentation</h2></div>
        <p className="muted">Project write-ups will be downloadable here once each project is written and tested. <Link to="/projects">See planned projects</Link>.</p>
      </section>
    </div>
  );
}
