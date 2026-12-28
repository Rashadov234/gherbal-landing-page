import { useId } from 'react';
import Icon from '../shared/Icon.jsx';
import PageItem from './PageItem.jsx';
import { t } from '../../i18n.js';
import './SectionTile.css';

/** "1 page", "2 pages", "5 pages", "13 pages" with Arabic number agreement. */
function arabicPageCount(count) {
  if (count === 1) return 'صفحة واحدة';
  if (count === 2) return 'صفحتان';
  if (count >= 3 && count <= 10) return `${count} صفحات`;
  return `${count} صفحة`;
}

/**
 * First level of the directory: one section as a tile in the grid.
 * Clicking the tile opens its pages in a full-width panel. The grid places that panel
 * directly under the row the tile sits in (see .directory__grid in SectionDirectory.css).
 *
 * @param {object}   section       A section from data/sections
 * @param {boolean}  isOpen
 * @param {Function} onToggle      Called when the tile is clicked
 * @param {string[]} openPages     URLs of the pages whose subpages are showing
 * @param {Function} onTogglePage  Called with the page URL when its arrow is clicked
 */
export default function SectionTile({ section, isOpen, onToggle, openPages, onTogglePage }) {
  const panelId = useId();
  const { name, icon, pages } = section;
  const pageCount = t(
    `${pages.length} ${pages.length === 1 ? 'page' : 'pages'}`,
    arabicPageCount(pages.length),
  );

  // Two separate columns, so opening a page only pushes down the pages below it.
  const middle = Math.ceil(section.totalPages / 2);
  const columns = [
    pages.filter((page) => page.position < middle),
    pages.filter((page) => page.position >= middle),
  ];

  return (
    <>
      <button
        type="button"
        className={isOpen ? 'section-tile section-tile--open' : 'section-tile'}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className="section-tile__top">
          <span className="section-tile__icon">
            <Icon name={icon} size={22} />
          </span>
          <Icon className="section-tile__arrow" name="arrowDown" size={20} strokeWidth={2.4} />
        </span>
        <h3 className="section-tile__name">{name}</h3>
        <span className="section-tile__count">{pageCount}</span>
      </button>

      <div id={panelId} className="section-panel" hidden={!isOpen}>
        <p className="section-panel__title">
          <Icon name={icon} size={18} />
          {name}
        </p>
        <div className="section-panel__pages">
          {columns.map((columnPages, index) => (
            <div key={index}>
              {columnPages.map((page) => (
                <PageItem
                  key={page.url}
                  page={page}
                  isOpen={openPages.includes(page.url)}
                  onToggle={() => onTogglePage(page.url)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
