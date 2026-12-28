import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { siteUrl } from '../../data/site.js';
import { IS_ARABIC, OTHER_LANG, otherLanguageUrl, t } from '../../i18n.js';
import { sections } from '../../data/sections/index.js';
import './SectionsMenu.css';

function Chevron() {
  return (
    <svg className="menu__chevron" viewBox="0 0 24 24" width="14" height="14" fill="none"
      stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/**
 * One page in the menu. The name opens the page; when it has subpages,
 * the arrow next to it folds them open underneath.
 */
function MenuPage({ page, isOpen, onToggle }) {
  const listId = useId();
  const hasSubpages = page.subpages.length > 0;

  return (
    <div className={`menu__page${isOpen ? ' menu__page--open' : ''}`}>
      <div className="menu__page-row">
        <a className="menu__link" href={page.url}>
          <span className="menu__dot" />
          {page.name}
        </a>
        {hasSubpages && (
          <button
            className="menu__page-toggle"
            type="button"
            aria-expanded={isOpen}
            aria-controls={listId}
            aria-label={t(`Subpages of ${page.name}`, `الصفحات الفرعية لـ${page.name}`)}
            onClick={onToggle}
          >
            <Chevron />
          </button>
        )}
      </div>

      {hasSubpages && (
        <ul id={listId} className="menu__subpages" hidden={!isOpen}>
          {page.subpages.map((subpage) => (
            <li key={subpage.url}>
              <a className="menu__sublink" href={subpage.url}>
                {subpage.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * Side panel opened by the "Sections" button: every section as a fold-out group of page links.
 * Closes on the × button, the Escape key, or a click on the dimmed backdrop.
 */
export default function SectionsMenu({ open, onClose }) {
  const [openGroups, setOpenGroups] = useState({});
  const [openPages, setOpenPages] = useState({});
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    closeButtonRef.current?.focus();
    const onKeyDown = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKeyDown);
    // Stop the page behind the menu from scrolling
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  function toggleGroup(name) {
    setOpenGroups((groups) => ({ ...groups, [name]: !groups[name] }));
  }

  function togglePage(url) {
    setOpenPages((pages) => ({ ...pages, [url]: !pages[url] }));
  }

  // Rendered on <body>: the header's backdrop-filter would otherwise trap this
  // fixed overlay inside the header's own box.
  return createPortal(
    <div
      className={`menu${open ? ' menu--open' : ''}`}
      role="presentation"
      onClick={(event) => event.target === event.currentTarget && onClose()}
      inert={!open}
    >
      <div className="menu__panel" role="dialog" aria-modal="true" aria-label={t('Data sections', 'أقسام البيانات')}>
        <div className="menu__head">
          <b>{t('Data sections', 'أقسام البيانات')}</b>
          <button ref={closeButtonRef} className="menu__close" type="button" aria-label={t('Close', 'إغلاق')} onClick={onClose}>
            ×
          </button>
        </div>

        <a className="menu__lang" href={otherLanguageUrl()} hrefLang={OTHER_LANG} lang={OTHER_LANG}>
          {IS_ARABIC ? 'English' : 'عربي'}
        </a>
        <a className="menu__link" href={siteUrl()}>
          <span className="menu__dot" />
          {t('Home', 'الرئيسية')}
        </a>

        {sections.map((section) => {
          const isOpen = Boolean(openGroups[section.name]);
          const listId = `menu-${section.icon}-${section.name.replace(/\W+/g, '-').toLowerCase()}`;
          return (
            <div key={section.name} className={`menu__group${isOpen ? ' menu__group--open' : ''}`}>
              <button
                className="menu__group-title"
                type="button"
                aria-expanded={isOpen}
                aria-controls={listId}
                onClick={() => toggleGroup(section.name)}
              >
                <span>{section.name}</span>
                <i className="menu__count">{section.pages.length}</i>
                <Chevron />
              </button>
              <div id={listId} className="menu__group-body" hidden={!isOpen}>
                {section.pages.map((page) => (
                  <MenuPage
                    key={page.url}
                    page={page}
                    isOpen={Boolean(openPages[page.url])}
                    onToggle={() => togglePage(page.url)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>,
    document.body,
  );
}
