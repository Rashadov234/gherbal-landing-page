import { useCallback, useRef, useState } from 'react';
import { ARABIC_SITE_URL, siteUrl } from '../../data/site.js';
import Logo from './Logo.jsx';
import SectionsMenu from './SectionsMenu.jsx';
import './Header.css';

/** Scrolls to the search box in the banner and puts the cursor in it. */
function focusSearch() {
  const input = document.getElementById('site-search');
  if (!input) return;
  input.scrollIntoView({ behavior: 'smooth', block: 'center' });
  input.focus({ preventScroll: true });
}

/**
 * Sticky navy bar, laid out like the live site: logo, three icon buttons
 * (language, search, dashboards), then "Sections" on the far side, which opens the side menu.
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionsButtonRef = useRef(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    sectionsButtonRef.current?.focus();
  }, []);

  return (
    <header className="nav">
      <div className="container nav__content">
        <a className="nav__logo" href={siteUrl()} aria-label="Gherbal Initiative, home">
          <Logo />
        </a>

        <a className="nav__icon" href={ARABIC_SITE_URL} lang="ar" title="عربي" aria-label="التبديل إلى العربية">
          🌐
        </a>
        <button className="nav__icon" type="button" title="Search" aria-label="Search" onClick={focusSearch}>
          🔍
        </button>
        <a className="nav__icon" href={siteUrl('dashboards')} title="Dashboards" aria-label="Dashboards">
          📊
        </a>

        <button
          ref={sectionsButtonRef}
          className="nav__sections"
          type="button"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <span className="nav__sections-label">Sections</span> ☰
        </button>
      </div>

      <SectionsMenu open={menuOpen} onClose={closeMenu} />
    </header>
  );
}
