import { useEffect, useState, type ReactNode } from 'react';
import {
  COMPONENTS,
  SECTIONS,
  getComponent,
} from './data/components';
import { ComponentsPage } from './pages/ComponentsPage';
import { ButtonPage } from './pages/ButtonPage';
import { TablePage } from './pages/TablePage';
import { IntroductionPage } from './pages/IntroductionPage';
import { InstallationPage } from './pages/InstallationPage';
import { ThemingPage } from './pages/ThemingPage';
import { ChangelogPage } from './pages/ChangelogPage';
import { ComingSoonPage } from './pages/ComingSoonPage';
import { CloseIcon, MenuIcon } from './components/icons';

type Route =
  | { kind: 'section'; section: string }
  | { kind: 'components' }
  | { kind: 'component'; slug: string };

const KNOWN_SECTIONS = new Set(['introduction', 'installation', 'theming', 'changelog']);

function parseRoute(): Route {
  const raw = window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '');
  const [section, slug] = raw.split('/');

  if (!raw) return { kind: 'components' };
  if (section === 'components' && slug) return { kind: 'component', slug };
  if (section === 'components') return { kind: 'components' };
  if (KNOWN_SECTIONS.has(section)) return { kind: 'section', section };

  return { kind: 'components' };
}

function getRouteKey(route: Route): string {
  if (route.kind === 'component') return `component-${route.slug}`;
  if (route.kind === 'section') return route.section;
  return 'components';
}

function getRouteTitle(route: Route): string {
  if (route.kind === 'components') return 'Components';
  if (route.kind === 'component') {
    return getComponent(route.slug)?.name ?? 'Components';
  }
  switch (route.section) {
    case 'introduction':
      return 'Introduction';
    case 'installation':
      return 'Installation';
    case 'theming':
      return 'Theming';
    case 'changelog':
      return 'Changelog';
    default:
      return 'Components';
  }
}

function renderPage(route: Route): ReactNode {
  if (route.kind === 'components') return <ComponentsPage />;

  if (route.kind === 'component') {
    if (route.slug === 'button') return <ButtonPage />;
    if (route.slug === 'table') return <TablePage />;
    const meta = getComponent(route.slug);
    return <ComingSoonPage name={meta?.name ?? 'Component'} />;
  }

  switch (route.section) {
    case 'introduction':
      return <IntroductionPage />;
    case 'installation':
      return <InstallationPage />;
    case 'theming':
      return <ThemingPage />;
    case 'changelog':
      return <ChangelogPage />;
    default:
      return <ComponentsPage />;
  }
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseRoute());
  const [menuOpen, setMenuOpen] = useState(false);
  const routeKey = getRouteKey(route);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash && !hash.startsWith('#/')) return;
      setRoute(parseRoute());
    };

    window.addEventListener('hashchange', handleHashChange);
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/components');
    }

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = `${getRouteTitle(route)} — 12pxui`;
    window.scrollTo({ top: 0 });
    setMenuOpen(false);
  }, [routeKey, route]);

  useEffect(() => {
    const scroller = document.getElementById('docs-nav');
    const activeLink = scroller?.querySelector<HTMLElement>('.sidebar-link.is-active');

    if (!scroller || !activeLink) return;

    const linkRect = activeLink.getBoundingClientRect();
    const scrollerRect = scroller.getBoundingClientRect();
    const margin = 8;
    const outOfView =
      linkRect.top < scrollerRect.top + margin ||
      linkRect.bottom > scrollerRect.bottom - margin;

    if (outOfView) {
      scroller.scrollTop +=
        linkRect.top -
        scrollerRect.top -
        scroller.clientHeight / 2 +
        linkRect.height / 2;
    }
  }, [routeKey]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const activeId =
    route.kind === 'component'
      ? route.slug
      : route.kind === 'components'
        ? 'components'
        : route.section;

  return (
    <div className="app">
      <a className="skip-link" href="#main-content">
        İçeriğe geç
      </a>

      <header className="mobile-bar">
        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen(true)}
          aria-label="Navigasyonu aç"
          aria-expanded={menuOpen}
          aria-controls="docs-sidebar"
        >
          <MenuIcon width={18} height={18} />
        </button>
        <a className="mobile-brand" href="#/introduction">
          <span className="brand-glyph">12</span>
          <span>12pxui</span>
        </a>
        <span className="brand-version">v0.2.0</span>
      </header>

      <div className="docs-shell">
        <div
          className={`sidebar-backdrop${menuOpen ? ' is-visible' : ''}`}
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />

        <aside
          id="docs-sidebar"
          className={`docs-sidebar${menuOpen ? ' is-open' : ''}`}
          aria-label="Dokümantasyon navigasyonu"
        >
          <div className="sidebar-brand-row">
            <a className="sidebar-brand" href="#/introduction">
              <span className="brand-glyph">12</span>
              <span className="brand-name">12pxui</span>
            </a>
            <span className="brand-version">v0.2.0</span>
            <button
              type="button"
              className="sidebar-close-button"
              onClick={() => setMenuOpen(false)}
              aria-label="Navigasyonu kapat"
            >
              <CloseIcon width={18} height={18} />
            </button>
          </div>

          <nav className="sidebar-nav" id="docs-nav">
            <div className="sidebar-group">
              <div className="sidebar-label">Sections</div>
              <div className="sidebar-links">
                {SECTIONS.map((section) => {
                  const isActive = activeId === section.id;
                  return (
                    <a
                      key={section.id}
                      className={`sidebar-link${isActive ? ' is-active' : ''}`}
                      href={
                        section.id === 'components'
                          ? '#/components'
                          : `#/${section.id}`
                      }
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {section.label}
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="sidebar-group">
              <div className="sidebar-label">Components</div>
              <div className="sidebar-links">
                {COMPONENTS.map((component) => {
                  const isActive = activeId === component.slug;
                  const isPlanned = component.status === 'planned';
                  return (
                    <a
                      key={component.slug}
                      className={[
                        'sidebar-link',
                        isActive ? 'is-active' : '',
                        isPlanned ? 'is-planned' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      href={`#/components/${component.slug}`}
                      aria-current={isActive ? 'page' : undefined}
                      title={isPlanned ? `${component.name} — yakında` : component.name}
                    >
                      <span>{component.name}</span>
                      {component.isNew && (
                        <>
                          <span className="nav-new-dot" aria-hidden="true" />
                          <span className="sr-only">Yeni</span>
                        </>
                      )}
                      {isPlanned && <span className="sr-only">Yakında</span>}
                    </a>
                  );
                })}
              </div>
            </div>
          </nav>

          <div className="sidebar-footer">
            <span>12px radius system</span>
            <span>2026</span>
          </div>
        </aside>

        <main className="main" id="main-content" tabIndex={-1}>
          <div className="main-inner" key={routeKey}>
            {renderPage(route)}
          </div>
        </main>
      </div>
    </div>
  );
}
