import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAsync, useCatalog } from '../hooks/useData';
import { loadInterview, loadLesson, pad2, type LessonRef } from '../services/data';
import { renderMermaid } from '../components/LessonContent';
import { ErrorBox, Loading } from '../components/ui';
import type { InterviewItem, Lesson } from '../types';

/**
 * Print-ready notes generated from the CURRENT lesson data, so downloads can
 * never be out of date with the website. Users save it with "Save as PDF".
 */
export default function PrintView() {
  const { scope = '', id = '' } = useParams();
  const idx = useCatalog();
  const root = useRef<HTMLDivElement>(null);
  const [printed, setPrinted] = useState(false);

  let refs: LessonRef[] = [];
  let title = '';
  let subtitle = '';
  if (scope === 'lesson' && idx.lessonById.get(id)) {
    const r = idx.lessonById.get(id)!;
    refs = [r];
    title = r.title;
    subtitle = `${r.course.title} · Module ${r.moduleIndex + 1}: ${r.module.title}`;
  } else if (scope === 'module' && idx.moduleById.get(id)) {
    const m = idx.moduleById.get(id)!;
    refs = idx.courseLessons.get(m.course.id)!.filter((l) => l.module.id === id);
    title = `Module ${m.index + 1}: ${m.module.title}`;
    subtitle = `Course ${pad2(m.course.number)} · ${m.course.title}`;
  } else if (scope === 'course' && idx.courseById.get(id)) {
    const c = idx.courseById.get(id)!;
    refs = idx.courseLessons.get(id)!;
    title = c.title;
    subtitle = `Course ${pad2(c.number)} · ${c.level}`;
  } else if (scope === 'interview') {
    const c = idx.courseById.get(id);
    title = c ? `${c.title} — Interview questions` : 'Interview questions — all courses';
    subtitle = 'Answered questions from published lessons';
  }
  const available = refs.filter((r) => r.status !== 'planned');
  const missing = refs.length - available.length;

  const lessons = useAsync<Lesson[]>(() => Promise.all(available.map((r) => loadLesson(r.id))), [scope, id]);
  const qs = useAsync<InterviewItem[]>(() => (scope === 'interview' ? loadInterview() : Promise.resolve([])), [scope]);
  const ready = !lessons.loading && !qs.loading;

  useEffect(() => {
    const prev = document.documentElement.dataset.theme;
    document.documentElement.dataset.theme = 'light';
    document.title = `${title} · BharathYadav notes`;
    return () => {
      if (prev) document.documentElement.dataset.theme = prev;
    };
  }, [title]);

  useEffect(() => {
    if (!ready || printed || !root.current) return;
    renderMermaid(root.current, false).then(() => {
      setPrinted(true);
      if (!new URLSearchParams(location.hash.split('?')[1]).has('noprint')) setTimeout(() => window.print(), 400);
    });
  }, [ready, printed]);

  if (!title) return <div className="print-page"><ErrorBox message="Unknown download." /></div>;
  const questions = (qs.data || []).filter((q) => idx.courseById.get(id) ? q.courseId === id : true);
  const now = new Date().toISOString().slice(0, 10);

  return (
    <div className="print-page" ref={root}>
      <div className="print-actions no-print">
        <button className="btn primary" onClick={() => window.print()}>Save as PDF / Print</button>
        <Link className="btn ghost" to="/downloads">Back to downloads</Link>
        <span className="muted small">In the print dialog choose “Save as PDF” as the destination.</span>
      </div>
      <header className="print-cover">
        <p className="brand-name">Bharath<span>Yadav</span></p>
        <h1>{title}</h1>
        <p className="lead">{subtitle}</p>
        <p className="muted small">
          Generated {now} from the live lesson content.
          {scope !== 'interview' && ` Includes ${available.length} of ${refs.length} lesson${refs.length === 1 ? '' : 's'}.`}
          {missing > 0 && ` ${missing} planned lesson${missing === 1 ? ' is' : 's are'} not written yet and listed below.`}
        </p>
      </header>

      {!ready && <Loading label="Preparing notes…" />}
      {lessons.error && <ErrorBox message={lessons.error} />}

      {scope === 'interview' ? (
        questions.length === 0 ? <p>No answered questions yet.</p> : (
          <ol className="print-questions">
            {questions.map((q) => (
              <li key={q.id}>
                <h3 dangerouslySetInnerHTML={{ __html: q.question }} />
                <p className="muted small">{q.level} · {q.type} · from “{idx.lessonById.get(q.lessonId)?.title}”</p>
                <div className="content" dangerouslySetInnerHTML={{ __html: q.answerHtml }} />
              </li>
            ))}
          </ol>
        )
      ) : (
        <>
          {refs.length > 1 && (
            <section className="print-toc">
              <h2>Contents</h2>
              <ol>
                {refs.map((r) => <li key={r.id} className={r.status === 'planned' ? 'muted' : ''}>{r.title}{r.status === 'planned' && ' — not yet available'}</li>)}
              </ol>
            </section>
          )}
          {(lessons.data || []).map((l) => {
            const r = idx.lessonById.get(l.id)!;
            return (
              <article key={l.id} className="print-lesson">
                <p className="eyebrow">{r.course.title} · Module {r.moduleIndex + 1}: {r.module.title}</p>
                <h1>{l.title}</h1>
                <p className="muted small">Version {l.version} · last updated {l.updated} · {l.difficulty}{l.sample ? ' · sample lesson' : ''}</p>
                {l.leadHtml && <div className="content" dangerouslySetInnerHTML={{ __html: l.leadHtml }} />}
                {l.sections.map((s) => (
                  <section key={s.id}>
                    <h2>{s.title}</h2>
                    {s.html && <div className="content" dangerouslySetInnerHTML={{ __html: s.html }} />}
                    {s.questions?.map((q) => (
                      <div key={q.id} className="print-q">
                        <h3 dangerouslySetInnerHTML={{ __html: q.question }} />
                        <p className="muted small">{q.level} · {q.type}</p>
                        <div className="content" dangerouslySetInnerHTML={{ __html: q.answerHtml }} />
                      </div>
                    ))}
                  </section>
                ))}
              </article>
            );
          })}
        </>
      )}
      <footer className="print-footer">BharathYadav · AI + Data Engineering · Created by Bharath Kumar (bharath524419@gmail.com)</footer>
    </div>
  );
}
