import { memo, useEffect, useRef, useState } from 'react';
import type { Lesson, Question, Section } from '../types';
import { useLearning } from '../features/learning-store';
import { Icon } from './Icon';

let mermaidLoader: Promise<typeof import('mermaid').default> | null = null;
let mermaidSeq = 0;

/** Render Mermaid diagrams (lazy-loaded library) inside a container. */
export async function renderMermaid(root: HTMLElement, dark: boolean) {
  const blocks = Array.from(root.querySelectorAll<HTMLElement>('.mermaid-block'));
  if (!blocks.length) return;
  mermaidLoader ??= import('mermaid').then((m) => m.default);
  const mermaid = await mermaidLoader;
  const css = getComputedStyle(document.documentElement);
  const v = (n: string) => css.getPropertyValue(n).trim();
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    theme: 'base',
    fontFamily: 'Inter, system-ui, sans-serif',
    themeVariables: {
      darkMode: dark,
      background: v('--surface'),
      primaryColor: v('--surface-2'),
      primaryTextColor: v('--text'),
      primaryBorderColor: v('--pink'),
      lineColor: v('--text-2'),
      secondaryColor: v('--yellow-soft'),
      tertiaryColor: v('--surface'),
      clusterBkg: v('--pink-soft'),
      clusterBorder: v('--pink'),
      fontSize: '15px',
    },
    flowchart: { curve: 'basis', htmlLabels: true },
  });
  for (const block of blocks) {
    const src = block.querySelector('.mermaid-src')?.textContent || '';
    let out = block.querySelector<HTMLElement>('.mermaid-out');
    if (!out) {
      out = document.createElement('div');
      out.className = 'mermaid-out';
      block.appendChild(out);
    }
    try {
      const { svg } = await mermaid.render(`mmd-${++mermaidSeq}`, src);
      out.innerHTML = svg;
      block.classList.add('rendered');
    } catch (e) {
      out.innerHTML = `<p class="muted">Diagram could not be rendered.</p>`;
      console.error(e);
    }
  }
}

/** Shared behaviour for rendered lesson HTML: copy buttons + mermaid. */
export function useRichContent(deps: unknown[]) {
  const ref = useRef<HTMLDivElement>(null);
  const { state } = useLearning();
  const dark = state.settings.theme !== 'light';
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const t = setTimeout(() => renderMermaid(el, dark), 30);
    const onClick = (e: MouseEvent) => {
      const zoomTarget = (e.target as HTMLElement).closest<HTMLElement>('.lesson-figure img, .mermaid-out');
      if (zoomTarget) {
        openZoom(zoomTarget.tagName === 'IMG' ? zoomTarget.outerHTML : zoomTarget.innerHTML);
        return;
      }
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('.copy-code');
      if (!btn) return;
      const code = btn.closest('.code-block')?.querySelector('code')?.textContent || '';
      navigator.clipboard?.writeText(code).then(
        () => {
          btn.textContent = 'Copied';
          setTimeout(() => (btn.textContent = 'Copy'), 1400);
        },
        () => (btn.textContent = 'Press Ctrl+C'),
      );
    };
    el.addEventListener('click', onClick);
    return () => {
      clearTimeout(t);
      el.removeEventListener('click', onClick);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dark, ...deps]);
  return ref;
}

/** Full-screen zoom for images and diagrams (click or Esc to close). */
function openZoom(html: string) {
  const overlay = document.createElement('div');
  overlay.className = 'zoom-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Enlarged image');
  overlay.innerHTML = `<button type="button" class="zoom-close">Close ✕</button><div class="zoom-box">${html}</div>`;
  const close = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
  overlay.addEventListener('click', close);
  document.addEventListener('keydown', onKey);
  document.body.appendChild(overlay);
  overlay.querySelector<HTMLButtonElement>('.zoom-close')?.focus();
}

/** Learning flow: every section kind maps to one step. */
export const FLOW = ['Understand', 'See', 'Try', 'Verify', 'Troubleshoot', 'Interview', 'Practice'] as const;
const STEP: Record<string, (typeof FLOW)[number]> = {
  question: 'Understand', definition: 'Understand', simple: 'Understand', why: 'Understand', types: 'Understand', comparison: 'Understand', math: 'Understand',
  how: 'See', components: 'See', architecture: 'See', visual: 'See',
  example: 'Try', implementation: 'Try',
  output: 'Verify',
  mistakes: 'Troubleshoot', troubleshooting: 'Troubleshoot',
  interview: 'Interview',
  practice: 'Practice',
};
export const stepOf = (kind: string, title = '') => {
  if (STEP[kind]) return STEP[kind];
  const t = title.toLowerCase();
  if (/definition|explanation|overview|concept/.test(t)) return 'Understand';
  if (/diagram|architecture|internal/.test(t)) return 'See';
  if (/example|code|implementation|syntax/.test(t)) return 'Try';
  if (/output|result/.test(t)) return 'Verify';
  if (/mistake|troubleshoot|error|pitfall/.test(t)) return 'Troubleshoot';
  if (/interview/.test(t)) return 'Interview';
  if (/practice|exercise|check your understanding/.test(t)) return 'Practice';
  return undefined;
};

export const Html = memo(function Html({ html, className }: { html: string; className?: string }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
});

export function QuestionCard({ q, hidden, lessonLink }: { q: Question; hidden: boolean; lessonLink?: React.ReactNode }) {
  const { state, toggleQuestionBookmark, togglePracticed } = useLearning();
  const [open, setOpen] = useState(!hidden);
  useEffect(() => setOpen(!hidden), [hidden]);
  const practiced = !!state.practiced[q.id];
  const saved = !!state.questionBookmarks[q.id];
  return (
    <div className={`qcard${practiced ? ' practiced' : ''}`} id={q.id}>
      <div className="qcard-meta">
        <span className={`chip lvl-${q.level.toLowerCase().replace(/[^a-z]/g, '')}`}>{q.level}</span>
        <span className="chip">{q.type}</span>
                {practiced && <span className="chip chip-ok"><Icon name="check" size={12} /> Practiced</span>}
      </div>
      <h3 className="qcard-q" dangerouslySetInnerHTML={{ __html: q.question }} />
      {open ? (
        <div className="qcard-a content" dangerouslySetInnerHTML={{ __html: q.answerHtml }} />
      ) : (
        <p className="muted small">Think about your answer first, then reveal it.</p>
      )}
      <div className="qcard-actions">
        <button className="btn sm" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          <Icon name="eye" size={15} /> {open ? 'Hide answer' : 'Reveal answer'}
        </button>
        <button className={`btn sm ghost${practiced ? ' on' : ''}`} onClick={() => togglePracticed(q.id)} aria-pressed={practiced}>
          <Icon name="check" size={15} /> {practiced ? 'Practiced' : 'Mark practiced'}
        </button>
        <button className={`btn sm ghost${saved ? ' on' : ''}`} onClick={() => toggleQuestionBookmark(q.id)} aria-pressed={saved}>
          <Icon name="bookmark" size={15} /> {saved ? 'Saved' : 'Save'}
        </button>
        {lessonLink}
      </div>
    </div>
  );
}

export const INTERVIEW_KINDS = ['question', 'definition', 'comparison', 'troubleshooting', 'interview', 'summary'];

export function visibleSections(lesson: Lesson, mode: 'learning' | 'interview'): Section[] {
  return mode === 'interview' ? lesson.sections.filter((s) => INTERVIEW_KINDS.includes(s.kind)) : lesson.sections;
}

export function LessonBody({ lesson, mode, onCopyLink }: { lesson: Lesson; mode: 'learning' | 'interview'; onCopyLink: (id: string) => void }) {
  const ref = useRichContent([lesson.id, mode]);
  const sections = visibleSections(lesson, mode);
  return (
    <div ref={ref} className="lesson-body">
      {lesson.leadHtml && <Html html={lesson.leadHtml} className="content lead" />}
      {sections.map((s) => (
        <section key={s.id} id={s.id} className={`lsec k-${s.kind}`} aria-labelledby={`h-${s.id}`}>
          <h2 id={`h-${s.id}`}>
            {stepOf(s.kind, s.title) && <span className={`step-chip s-${stepOf(s.kind, s.title)!.toLowerCase()}`}>{stepOf(s.kind, s.title)}</span>}
            {s.title}
            <button className="anchor-btn" onClick={() => onCopyLink(s.id)} aria-label={`Copy link to section ${s.title}`} title="Copy link to this section">
              <Icon name="link" size={15} />
            </button>
          </h2>
          {s.html && <Html html={s.html} className="content" />}
          {s.questions && (
            <div className="qlist">
              {s.questions.map((q) => (
                <QuestionCard key={q.id} q={q} hidden={mode === 'interview'} />
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
