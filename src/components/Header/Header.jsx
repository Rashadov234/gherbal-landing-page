import { useCallback, useRef, useState } from 'react';
import { siteUrl } from '../../data/site.js';
import { IS_ARABIC, OTHER_LANG, otherLanguageUrl, t } from '../../i18n.js';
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
        <a className="nav__logo" href={siteUrl()} aria-label={t('Gherbal Initiative, home', 'مبادرة غربال، الصفحة الرئيسية')}>
          <Logo />
        </a>

        <a
          className="nav__icon"
          href={otherLanguageUrl()}
          hrefLang={OTHER_LANG}
          title={IS_ARABIC ? 'English' : 'عربي'}
          aria-label={IS_ARABIC ? 'Switch to English' : 'التبديل إلى العربية'}
        >
          🌐
        </a>
        <button className="nav__icon" type="button" title={t('Search', 'بحث')} aria-label={t('Search', 'بحث')} onClick={focusSearch}>
          🔍
        </button>
        <a className="nav__icon" href={siteUrl('dashboards')} title={t('Dashboards', 'لوحات البيانات')} aria-label={t('Dashboards', 'لوحات البيانات')}>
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
          <span className="nav__sections-label">{t('Sections', 'الأقسام')}</span> ☰
        </button>
      </div>

      <SectionsMenu open={menuOpen} onClose={closeMenu} />
    </header>
  );
}
