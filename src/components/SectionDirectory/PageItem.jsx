import { useId } from 'react';
import Icon from '../shared/Icon.jsx';
import { t } from '../../i18n.js';
import './PageItem.css';

/** Lists longer than this are shown in two columns on wide screens. */
const LONG_LIST_LENGTH = 8;

/**
 * Second level of the directory: one page.
 * The name opens the page, and the arrow shows its subpages.
 *
 * @param {object}   page
 * @param {boolean}  isOpen    Whether the subpages are showing
 * @param {Function} onToggle  Called when the arrow is clicked
 */
export default function PageItem({ page, isOpen, onToggle }) {
  const listId = useId();
  const { name, url, subpages, totalSubpages } = page;

  const listClass =
    totalSubpages > LONG_LIST_LENGTH ? 'subpages subpages--two-columns' : 'subpages';

  return (
    <div>
      <div className="page-item">
        <a className="page-item__link" href={url}>
          {name}
        </a>

        {totalSubpages > 0 && (
          <button
            type="button"
            className="page-item__toggle"
            aria-expanded={isOpen}
            aria-controls={listId}
            aria-label={t(`Subpages of ${name}`, `الصفحات الفرعية لـ${name}`)}
            onClick={onToggle}
          >
            {totalSubpages}
            <Icon name="arrowDown" size={18} strokeWidth={2.6} />
          </button>
        )}
      </div>

      {totalSubpages > 0 && (
        <ul id={listId} className={listClass} hidden={!isOpen}>
          {subpages.map((subpage) => (
            <li key={subpage.url}>
              <a href={subpage.url}>{subpage.name}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
