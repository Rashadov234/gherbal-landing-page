import { useEffect, useState } from 'react';
import { sections } from '../../data/sections/index.js';
import { filterSections } from '../../utils/search.js';
import Icon from '../shared/Icon.jsx';
import SectionTitle from '../shared/SectionTitle.jsx';
import SectionRow from './SectionRow.jsx';
import { t } from '../../i18n.js';
import './SectionDirectory.css';

/** Returns a copy of the list with the item added, or removed if it was already there. */
function toggleItem(list, item) {
  return list.includes(item) ? list.filter((other) => other !== item) : [...list, item];
}

/**
 * "Every section": a two-level dropdown list.
 * A section opens to show its pages, and a page opens to show its subpages.
 */
export default function SectionDirectory() {
  const [listOpen, setListOpen] = useState(true); // open on load; the arrow beside the title folds it
  const [filterText, setFilterText] = useState('');
  const [openSections, setOpenSections] = useState([]); // names of the open sections
  const [openPages, setOpenPages] = useState([]); // URLs of the open pages

  const visibleSections = filterSections(sections, filterText);

  // Two columns: the first half of the sections on one side, the second half on the other.
  // Each section keeps its column while filtering, and opening one only pushes down its own column.
  const half = Math.ceil(sections.length / 2);
  const columnOf = (section) => (sections.findIndex((s) => s.name === section.name) < half ? 0 : 1);
  const columns = [
    visibleSections.filter((section) => columnOf(section) === 0),
    visibleSections.filter((section) => columnOf(section) === 1),
  ];

  // Arriving through a #sections link (such as "Every Section" under the banner) opens the list.
  useEffect(() => {
    function openIfTargeted() {
      if (window.location.hash === '#sections') setListOpen(true);
    }
    // Opened straight from an address ending in #sections: the browser tried to jump there before
    // the page was drawn, so scroll there now that it exists.
    if (window.location.hash === '#sections') {
      setListOpen(true);
      requestAnimationFrame(() => document.getElementById('sections')?.scrollIntoView());
    }
    window.addEventListener('hashchange', openIfTargeted);
    return () => window.removeEventListener('hashchange', openIfTargeted);
  }, []);

  // Typing opens every section with a match, and every page with a matching subpage.
  // Clearing the field closes everything again.
  function handleFilterChange(event) {
    const newText = event.target.value;
    setFilterText(newText);
    setListOpen(true);

    if (newText.trim() === '') {
      setOpenSections([]);
      setOpenPages([]);
      return;
    }

    const matches = filterSections(sections, newText);
    const matchingPages = matches.flatMap((section) => section.pages);
    setOpenSections(matches.map((section) => section.name));
    setOpenPages(matchingPages.filter((page) => page.matchedBySubpage).map((page) => page.url));
  }

  return (
    <section id="sections" className="container directory">
      <div className="directory__header">
        <SectionTitle>
          <button
            type="button"
            className={listOpen ? 'directory__toggle directory__toggle--open' : 'directory__toggle'}
            aria-expanded={listOpen}
            aria-controls="directory-list"
            onClick={() => setListOpen(!listOpen)}
          >
            {t('Every section', 'كل الأقسام')}
            <span className="directory__toggle-arrow">
              <Icon name="arrowDown" size={24} strokeWidth={2.4} />
            </span>
          </button>
        </SectionTitle>
        <input
          className="directory__filter"
          type="text"
          autoComplete="off"
          placeholder={t('Filter pages and subpages', 'صفّوا الصفحات والصفحات الفرعية')}
          aria-label={t('Filter pages and subpages', 'صفّوا الصفحات والصفحات الفرعية')}
          value={filterText}
          onChange={handleFilterChange}
        />
      </div>

      <div id="directory-list" hidden={!listOpen}>
        <div className="directory__columns">
          {columns.map((columnSections, index) => (
            <div key={index} className="directory__column">
              {columnSections.map((section) => (
                <SectionRow
                  key={section.name}
                  section={section}
                  isOpen={openSections.includes(section.name)}
                  onToggle={() => setOpenSections((list) => toggleItem(list, section.name))}
                  openPages={openPages}
                  onTogglePage={(url) => setOpenPages((list) => toggleItem(list, url))}
                />
              ))}
            </div>
          ))}
        </div>

        {visibleSections.length === 0 && (
          <p className="directory__empty">
            {t(
              'No page has that name. Try a shorter word, such as “bank” or “court”.',
              'لا صفحة بهذا الاسم. جرّبوا كلمة أقصر، مثل «مصرف» أو «محكمة».',
            )}
          </p>
        )}
      </div>
    </section>
  );
}
