import { keyFigures } from '../../data/keyFigures.js';
import { t } from '../../i18n.js';
import './KeyFigures.css';

/** Strip of figures under the banner. The cards are not clickable. */
export default function KeyFigures() {
  return (
    <section className="key-figures" aria-label={t('The archive in numbers', 'الأرشيف بالأرقام')}>
      <div className="container key-figures__grid">
        {keyFigures.map(({ value, label, color }) => (
          <div key={value} className="key-figure" style={{ '--card-color': color }}>
            <b className="key-figure__value" dir="auto">{value}</b>
            <span className="key-figure__label">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
