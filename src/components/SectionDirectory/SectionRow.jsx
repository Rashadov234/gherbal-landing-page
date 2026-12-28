import { useId } from 'react';
import Icon from '../shared/Icon.jsx';
import PageItem from './PageItem.jsx';
import { t } from '../../i18n.js';
import './SectionRow.css';

/** "1 page", "2 pages", "5 pages", "13 pages" with Arabic number agreement. */
function arabicPageCount(count) {
  if (count === 1) return 'صفحة واحدة';
  if (count === 2) return 'صفحتان';
  if (count >= 3 && count <= 10) return `${count} صفحات`;
  return `${count} صفحة`;
}

/**
 * First level of the directory: one section as a row in its column.
 * Clicking the row opens its pages right under it, inside the same column.
 *
 * @param {object}   section       A section from data/sections
 * @param {boolean}  isOpen
 * @param {Function} onToggle      Called when the row is clicked
 * @param {string[]} openPages     URLs of the pages whose subpages are showing
 * @param {Function} onTogglePage  Called with the page URL when its arrow is clicked
 */
export default function SectionRow({ section, isOpen, onToggle, openPages, onTogglePage }) {
  const panelId = useId();
  const { name, icon, pages } = section;
  const pageCount = t(
    `${pages.length} ${pages.length === 1 ? 'page' : 'pages'}`,
    arabicPageCount(pages.length),
  );

  return (
    <div className={isOpen ? 'section-row section-row--open' : 'section-row'}>
      <button
        type="button"
        className="section-row__button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className="section-row__icon">
          <Icon name={icon} size={20} />
        </span>
        <span className="section-row__text">
          <h3 className="section-row__name">{name}</h3>
          <span className="section-row__count">{pageCount}</span>
        </span>
        <Icon className="section-row__arrow" name="arrowDown" size={20} strokeWidth={2.4} />
      </button>

      <div id={panelId} className="section-row__pages" hidden={!isOpen}>
        {pages.map((page) => (
          <PageItem
            key={page.url}
            page={page}
            isOpen={openPages.includes(page.url)}
            onToggle={() => onTogglePage(page.url)}
          />
        ))}
      </div>
    </div>
  );
}
