import { mostRequestedPages } from '../../data/mostRequestedPages.js';
import PictureCard from '../shared/PictureCard.jsx';
import { t } from '../../i18n.js';
import './MostRequested.css';

/** Row of the five most visited pages. */
export default function MostRequested() {
  return (
    <nav id="most-requested" className="container most-requested" aria-label={t('Most requested pages', 'الصفحات الأكثر طلباً')}>
      <p className="most-requested__intro">
        <b>{t('Most requested in the last ninety days,', 'الأكثر طلباً في الأيام التسعين الأخيرة،')}</b>{' '}
        {t('by measured visits', 'بحسب الزيارات المسجّلة')}
      </p>
      <div className="most-requested__grid">
        {mostRequestedPages.map((page) => (
          <PictureCard key={page.name} {...page} loadFirst />
        ))}
      </div>
    </nav>
  );
}
