import { useCallback, useEffect, useRef, useState } from 'react';
import { siteUrl } from '../../data/site.js';
import { IS_ARABIC, OTHER_LANG, otherLanguageUrl, t } from '../../i18n.js';
import Icon from '../shared/Icon.jsx';
import Logo from './Logo.jsx';
import SectionsMenu from './SectionsMenu.jsx';
import './Header.css';

/** Text links in the bar. On narrow screens they hide; all four are also in the Sections menu. */
const NAV_LINKS = [
  { label: t('Dashboards', 'لوحات البيانات'), path: 'dashboards' },
  { label: t('Hotline', 'الخط الساخن'), path: 'hotline' },
  { label: t('About', 'عن غربال'), path: 'about' },
  { label: t('Contact', 'تواصل معنا'), path: 'contact' },
];

/** Scrolls to the search box in the banner and puts the cursor in it. */
function focusSearch() {
  const input = document.getElementById('site-search');
  if (!input) return;
  input.scrollIntoView({ behavior: 'smooth', block: 'center' });
  input.focus({ preventScroll: true });
}

/**
 * Floating pill bar that stays at the top and tightens once the page scrolls.
 * Brand on one end; links, search, language and "Sections" (opens the side menu) on the other.
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sectionsButtonRef = useRef(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    sectionsButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={scrolled ? 'nav nav--scrolled' : 'nav'}>
      <div className="nav__pill">
        <a className="nav__brand" href={siteUrl()} aria-label={t('Gherbal Initiative, home', 'مبادرة غربال، الصفحة الرئيسية')}>
          <span className="nav__logo">
            <Logo />
          </span>
          <span className="nav__wordmark" aria-hidden="true">
            <b>{t('Gherbal', 'غربال')}</b>
            <small>{t('Open Data', 'البيانات المفتوحة')}</small>
          </span>
        </a>

        <nav className="nav__links" aria-label={t('Main', 'الرئيسية')}>
          {NAV_LINKS.map((link) => (
            <a key={link.path} className="nav__link" href={siteUrl(link.path)}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__tools">
          <button
            className="nav__tool"
            type="button"
            title={t('Search', 'بحث')}
            aria-label={t('Search', 'بحث')}
            onClick={focusSearch}
          >
            <Icon name="magnifier" size={19} />
          </button>

          <a
            className="nav__tool nav__lang"
            href={otherLanguageUrl()}
            hrefLang={OTHER_LANG}
            lang={OTHER_LANG}
            aria-label={IS_ARABIC ? 'Switch to English' : 'التبديل إلى العربية'}
          >
            <Icon name="globe" size={18} />
            <span className="nav__lang-label">{IS_ARABIC ? 'EN' : 'عربي'}</span>
          </a>

          <button
            ref={sectionsButtonRef}
            className="nav__sections"
            type="button"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Icon name="menu" size={18} strokeWidth={2.2} />
            <span className="nav__sections-label">{t('Sections', 'الأقسام')}</span>
          </button>
        </div>
      </div>

      <SectionsMenu open={menuOpen} onClose={closeMenu} />
    </header>
  );
}
