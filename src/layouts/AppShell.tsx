import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { SearchDialog } from '../components/SearchDialog';
import { Icon } from '../components/Icon';
import { useLearning } from '../features/learning-store';

const NAV = [
  { to: '/courses', label: 'Courses', icon: 'grid' },
  { to: '/interview', label: 'Interview', icon: 'mic' },
  { to: '/projects', label: 'Projects', icon: 'briefcase' },
  { to: '/my-learning', label: 'My Learning', icon: 'user' },
  { to: '/downloads', label: 'Downloads', icon: 'download' },
];

export const CREATOR = { name: 'Bharath Kumar', email: 'bharath524419@gmail.com' };

export function AppShell() {
  const { state, setSetting, storageOk } = useLearning();
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState(false);
  const [help, setHelp] = useState(false);
  const loc = useLocation();
  const collapsed = state.settings.sidebarCollapsed;

  useEffect(() => setDrawer(false), [loc.pathname]);
  useEffect(() => {
    if (!loc.hash || loc.pathname.startsWith('/lesson/')) window.scrollTo({ top: 0 });
  }, [loc.pathname, loc.hash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      const typing = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable || el.tagName === 'SELECT');
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearch(true);
      } else if (!typing && e.key === '/') {
        e.preventDefault();
        setSearch(true);
      } else if (!typing && e.key === '?') setHelp((h) => !h);
      else if (e.key === 'Escape') {
        setDrawer(false);
        setHelp(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const theme = state.settings.theme;
  const nextTheme = theme === 'dark' ? 'night' : theme === 'night' ? 'light' : 'dark';
  const themeName = { dark: 'Espresso Dark', night: 'Night Reading', light: 'Day' } as const;
  return (
    <div className={`shell${collapsed ? ' sidebar-collapsed' : ''}`}>
      <a href="#main" className="skip-link" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>
        Skip to content
      </a>
      <header className="topbar">
        <button className="icon-btn only-mobile" onClick={() => setDrawer(true)} aria-label="Open course navigation">
          <Icon name="menu" />
        </button>
        <button
          className="icon-btn only-desktop"
          onClick={() => setSetting('sidebarCollapsed', !collapsed)}
          aria-label={collapsed ? 'Show course navigation' : 'Hide course navigation'}
          aria-pressed={!collapsed}
          title={collapsed ? 'Show navigation' : 'Hide navigation'}
        >
          <Icon name="sidebar" />
        </button>
        <Link to="/" className="brand" aria-label="ADE home">
          <span className="brand-mark" aria-hidden>A</span>
          <span className="brand-name">ADE<span> · Bharath</span></span>
        </Link>
        <nav className="topnav" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => (isActive ? 'active' : '')}>
              <Icon name={n.icon} size={16} /> <span>{n.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="topbar-actions">
          <button className="search-trigger" onClick={() => setSearch(true)} aria-label="Search (Ctrl+K)">
            <Icon name="search" size={16} /> <span>Search</span> <kbd>Ctrl K</kbd>
          </button>
          <button className="icon-btn" onClick={() => setSetting('theme', nextTheme)} aria-label={`Theme: ${themeName[theme]}. Switch to ${themeName[nextTheme]}`} title={`${themeName[theme]} (click for ${themeName[nextTheme]})`}>
            <Icon name={theme === 'light' ? 'sun' : 'moon'} />
          </button>
        </div>
      </header>

      {!storageOk && (
        <div className="storage-warning" role="alert">
          Your browser is blocking local storage, so progress, bookmarks and notes will be lost when you close this tab.
        </div>
      )}

      <div className="body">
        <aside className="sidebar" aria-label="Courses">
          <Sidebar />
        </aside>
        {drawer && (
          <div className="drawer-backdrop" onClick={() => setDrawer(false)}>
            <aside className="drawer" role="dialog" aria-modal="true" aria-label="Course navigation" onClick={(e) => e.stopPropagation()}>
              <div className="drawer-head">
                <span className="brand-name">ADE<span> · Bharath</span></span>
                <button className="icon-btn" onClick={() => setDrawer(false)} aria-label="Close navigation">
                  <Icon name="x" />
                </button>
              </div>
              <nav className="drawer-nav" aria-label="Main">
                <NavLink to="/" end>Home</NavLink>
                {NAV.map((n) => (
                  <NavLink key={n.to} to={n.to}>{n.label}</NavLink>
                ))}
                <NavLink to="/glossary">Glossary</NavLink>
              </nav>
              <Sidebar onNavigate={() => setDrawer(false)} />
            </aside>
          </div>
        )}
        <main id="main" tabIndex={-1} className="main">
          <Outlet />
          <footer className="site-footer">
            <span>
              <strong className="brand-name sm">ADE<span> · Bharath</span></strong> · AI + Data Engineering learning platform
            </span>
            <span className="footer-links">
              <Link to="/glossary">Glossary</Link>
              <button className="linklike" onClick={() => setHelp(true)}>Keyboard shortcuts</button>
              <a href={`mailto:${CREATOR.email}`} className="creator" title={`Email ${CREATOR.name}`}>
                <Icon name="mail" size={13} /> Created by {CREATOR.name}
              </a>
            </span>
          </footer>
        </main>
      </div>

      <SearchDialog open={search} onClose={() => setSearch(false)} />
      {help && (
        <div className="modal-backdrop" onMouseDown={() => setHelp(false)}>
          <div className="help-dialog" role="dialog" aria-modal="true" aria-label="Keyboard shortcuts" onMouseDown={(e) => e.stopPropagation()}>
            <h2>Keyboard shortcuts</h2>
            <dl>
              <dt><kbd>Ctrl</kbd> <kbd>K</kbd> or <kbd>/</kbd></dt><dd>Search</dd>
              <dt><kbd>N</kbd> / <kbd>P</kbd></dt><dd>Next / previous lesson (on a lesson page)</dd>
              <dt><kbd>M</kbd></dt><dd>Mark lesson complete / incomplete</dd>
              <dt><kbd>I</kbd></dt><dd>Switch Learning / Interview mode</dd>
              <dt><kbd>?</kbd></dt><dd>Show this help</dd>
              <dt><kbd>Esc</kbd></dt><dd>Close dialogs and drawers</dd>
            </dl>
            <button className="btn" onClick={() => setHelp(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
