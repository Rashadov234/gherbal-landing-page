import SearchBox from '../SearchBox/SearchBox.jsx';
import HeroSlideshow from './HeroSlideshow.jsx';
import { t } from '../../i18n.js';
import './Hero.css';

/** Banner: headline and search on one side, rotating pictures on the other. */
export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__content">
        <div>
          <h1 className="hero__title">
            {/* The no-break space keeps the dash on the same line as the word before it */}
            {t(
              'What the state owns, spends, and withholds\u00a0— in numbers.',
              'ما تملكه الدولة وما تنفقه وما تحجبه\u00a0— بالأرقام.',
            )}
          </h1>
          <p className="hero__intro">
            {t(
              'Official records obtained by the Gherbal Initiative through right-to-information requests, published in full and searchable.',
              'سجلات رسمية حصلت عليها مبادرة غربال عبر طلبات الحق في الوصول إلى المعلومات، منشورة كاملة وقابلة للبحث.',
            )}
          </p>
          <SearchBox />
        </div>

        <HeroSlideshow />
      </div>
    </section>
  );
}
