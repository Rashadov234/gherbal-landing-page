import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ARABIC_SITE_URL, siteUrl } from '../../data/site.js';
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
 * Side panel opened by the "Sections" button: every section as a fold-out group of page links.
 * Closes on the × button, the Escape key, or a click on the dimmed backdrop.
 */
export default function SectionsMenu({ open, onClose }) {
  const [openGroups, setOpenGroups] = useState({});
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

  // Rendered on <body>: the header's backdrop-filter would otherwise trap this
  // fixed overlay inside the header's own box.
  return createPortal(
    <div
      className={`menu${open ? ' menu--open' : ''}`}
      role="presentation"
      onClick={(event) => event.target === event.currentTarget && onClose()}
      inert={!open}
    >
      <div className="menu__panel" role="dialog" aria-modal="true" aria-label="Data sections">
        <div className="menu__head">
          <b>Data sections</b>
          <button ref={closeButtonRef} className="menu__close" type="button" aria-label="Close" onClick={onClose}>
            ×
          </button>
        </div>

        <a className="menu__lang" href={ARABIC_SITE_URL} lang="ar">
          عربي
        </a>
        <a className="menu__link" href={siteUrl()}>
          <span className="menu__dot" />
          Home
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
                  <a key={page.url} className="menu__link" href={page.url}>
                    <span className="menu__dot" />
                    {page.name}
                  </a>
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
