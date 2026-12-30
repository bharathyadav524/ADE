import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Status } from '../types';
import { Icon } from './Icon';


export function StatusBadge({ status, sample }: { status: Status; sample?: boolean }) {
  // Editorial status (draft / review / published) is internal; learners only see "Coming soon".
  void sample;
  if (status !== 'planned') return null;
  return <span className="badge badge-planned">Coming soon</span>;
}

/** Shape + text, never colour alone. */
export function StatusDot({ status, done }: { status: Status; done: boolean }) {
  if (done) return <span className="dot dot-done" aria-label="Completed" title="Completed"><Icon name="check" size={11} /></span>;
  if (status === 'planned') return <span className="dot dot-planned" aria-label="Coming soon" title="Coming soon" />;
  return <span className="dot dot-todo" aria-label="Not completed yet" title="Not completed yet" />;
}

export function ProgressBar({ value, label, small }: { value: number; label?: string; small?: boolean }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  return (
    <div className={`progress${small ? ' progress-sm' : ''}`} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={label || 'Progress'}>
      <span style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Empty({ icon = 'info', title, children }: { icon?: string; title: string; children?: ReactNode }) {
  return (
    <div className="empty">
      <Icon name={icon} size={26} />
      <h3>{title}</h3>
      {children && <div className="muted">{children}</div>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <header className="page-header">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {children && <div className="page-lead">{children}</div>}
    </header>
  );
}

export function Crumbs({ items }: { items: { to?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <ol>
        {items.map((it, i) => (
          <li key={i}>
            {it.to && i < items.length - 1 ? <Link to={it.to}>{it.label}</Link> : <span aria-current={i === items.length - 1 ? 'page' : undefined}>{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Loading({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="loading" role="status">
      <span className="spinner" aria-hidden /> {label}
    </div>
  );
}

export function ErrorBox({ message }: { message: string }) {
  return (
    <div className="callout callout-warning" role="alert">
      <p className="callout-title">Something went wrong</p>
      <p>{message}</p>
    </div>
  );
}
