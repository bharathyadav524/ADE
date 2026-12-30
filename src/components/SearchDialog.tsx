import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCatalog, useAsync } from '../hooks/useData';
import { loadInterview, loadSearch } from '../services/data';
import { highlight, runSearch } from '../features/search';
import { Icon } from './Icon';

export function Highlight({ text, query }: { text: string; query: string }) {
  const parts = highlight(text, query);
  return (
    <>
      {parts.map((p, i) => (i % 2 === 1 ? <mark key={i}>{p}</mark> : <Fragment key={i}>{p}</Fragment>))}
    </>
  );
}

const TYPE_LABEL = { course: 'Course', module: 'Module', lesson: 'Lesson', question: 'Question' } as const;

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const idx = useCatalog();
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const docs = useAsync(() => (open ? loadSearch() : Promise.resolve([])), [open]);
  const qs = useAsync(() => (open ? loadInterview() : Promise.resolve([])), [open]);

  const results = useMemo(() => (q.trim().length < 2 ? [] : runSearch(idx, docs.data || [], qs.data || [], q).slice(0, 12)), [q, idx, docs.data, qs.data]);

  useEffect(() => {
    if (open) {
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);
  useEffect(() => setActive(0), [q]);

  if (!open) return null;
  const go = (to: string) => {
    onClose();
    nav(to);
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter') {
      if (active < results.length && results[active]) go(results[active].to);
      else if (q.trim()) go(`/search?q=${encodeURIComponent(q.trim())}`);
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="search-dialog" role="dialog" aria-modal="true" aria-label="Search the platform" onMouseDown={(e) => e.stopPropagation()} onKeyDown={onKey}>
        <div className="search-input">
          <Icon name="search" size={20} />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search courses, topics, technologies, interview questions…"
            aria-label="Search"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${active}` : undefined}
          />
          <kbd>Esc</kbd>
        </div>
        <ul className="search-results" id="search-results" role="listbox">
          {q.trim().length < 2 && <li className="muted pad">Type at least 2 characters. Try “embeddings”, “shuffle”, “SCD Type 2” or “RAM”.</li>}
          {q.trim().length >= 2 && results.length === 0 && <li className="muted pad">No results for “{q}”.</li>}
          {results.map((r, i) => (
            <li key={r.type + r.id} id={`sr-${i}`} role="option" aria-selected={i === active}>
              <button className={`search-hit${i === active ? ' active' : ''}`} onClick={() => go(r.to)} onMouseEnter={() => setActive(i)}>
                <span className={`hit-type t-${r.type}`}>{TYPE_LABEL[r.type]}</span>
                <span className="grow">
                  <strong><Highlight text={r.title} query={q} /></strong>
                  <small className="muted block">{r.context}{!r.available && ' · Planned'}</small>
                  {r.snippet && <small className="block snippet"><Highlight text={r.snippet} query={q} /></small>}
                </span>
              </button>
            </li>
          ))}
          {results.length > 0 && (
            <li role="option" aria-selected={active === results.length} id={`sr-${results.length}`}>
              <button className={`search-hit all${active === results.length ? ' active' : ''}`} onClick={() => go(`/search?q=${encodeURIComponent(q.trim())}`)}>
                See all results with filters <Icon name="right" size={14} />
              </button>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
