import { useState } from 'react';
import { sections } from '../../data/sections/index.js';
import { filterSections } from '../../utils/search.js';
import SectionTitle from '../shared/SectionTitle.jsx';
import SectionRow from './SectionRow.jsx';
import { t } from '../../i18n.js';
import './SectionDirectory.css';

const lastSectionName = sections.at(-1).name;

/** Returns a copy of the list with the item added, or removed if it was already there. */
function toggleItem(list, item) {
  return list.includes(item) ? list.filter((other) => other !== item) : [...list, item];
}

/**
 * "Every section": a two-level dropdown list.
 * A section opens to show its pages, and a page opens to show its subpages.
 */
export default function SectionDirectory() {
  const [filterText, setFilterText] = useState('');
  const [openSections, setOpenSections] = useState([]); // names of the open sections
  const [openPages, setOpenPages] = useState([]); // URLs of the open pages

  const visibleSections = filterSections(sections, filterText);

  // Typing opens every section with a match, and every page with a matching subpage.
  // Clearing the field closes everything again.
  function handleFilterChange(event) {
    const newText = event.target.value;
    setFilterText(newText);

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
        <SectionTitle>{t('Every section', 'كل الأقسام')}</SectionTitle>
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

      {visibleSections.map((section) => (
        <SectionRow
          key={section.name}
          section={section}
          isLast={section.name === lastSectionName}
          isOpen={openSections.includes(section.name)}
          onToggle={() => setOpenSections(toggleItem(openSections, section.name))}
          openPages={openPages}
          onTogglePage={(url) => setOpenPages(toggleItem(openPages, url))}
        />
      ))}

      {visibleSections.length === 0 && (
        <p className="directory__empty">
          {t(
            'No page has that name. Try a shorter word, such as “bank” or “court”.',
            'لا صفحة بهذا الاسم. جرّبوا كلمة أقصر، مثل «مصرف» أو «محكمة».',
          )}
        </p>
      )}
    </section>
  );
}
