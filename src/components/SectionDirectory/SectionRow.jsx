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
 * First level of the directory: one section, which opens to show its pages.
 *
 * @param {object}   section       A section from data/sections
 * @param {boolean}  isLast        True for the last section of the list, which closes it with a line
 * @param {boolean}  isOpen
 * @param {Function} onToggle      Called when the row is clicked
 * @param {string[]} openPages     URLs of the pages whose subpages are showing
 * @param {Function} onTogglePage  Called with the page URL when its arrow is clicked
 */
export default function SectionRow({ section, isLast, isOpen, onToggle, openPages, onTogglePage }) {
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

  function handleSummaryClick(event) {
    event.preventDefault(); // React controls the open state, not the browser
    onToggle();
  }

  return (
    <details className={isLast ? 'section-row section-row--last' : 'section-row'} open={isOpen}>
      <summary className="section-row__summary" onClick={handleSummaryClick}>
        <span className="section-row__icon">
          <Icon name={icon} size={20} />
        </span>
        <div>
          <h3 className="section-row__name">{name}</h3>
          <span className="section-row__count">{pageCount}</span>
        </div>
        <Icon className="section-row__arrow" name="arrowDown" size={24} strokeWidth={2.4} />
      </summary>

      <div className="section-row__pages">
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
    </details>
  );
}
