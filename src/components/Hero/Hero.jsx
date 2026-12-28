import SearchBox from '../SearchBox/SearchBox.jsx';
import Icon from '../shared/Icon.jsx';
import { t } from '../../i18n.js';
import './Hero.css';

/** Buttons under the banner that scroll down to a section (target = the section's id). */
const JUMP_LINKS = [
  { label: t('Most Requested', 'الأكثر طلباً'), target: 'most-requested', icon: 'star' },
  { label: t('Platforms', 'المنصّات'), target: 'platforms', icon: 'layers' },
  { label: t('Every Section', 'كل الأقسام'), target: 'sections', icon: 'grid' },
];

/** Banner: headline and search on one side, collage picture on the other. */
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

        <div className="hero__picture">
          <img
            src="/images/admin.jpg"
            alt={t(
              'Collage of the government palace, envelopes and a hand writing an information request',
              'صورة مركّبة للسراي الحكومي وأظرف ويد تكتب طلب معلومات',
            )}
          />
        </div>
      </div>

      <nav className="container hero__jumps" aria-label={t('Jump to a section', 'الانتقال إلى قسم')}>
        {JUMP_LINKS.map((link) => (
          <a key={link.target} className="hero__jump" href={`#${link.target}`}>
            <span className="hero__jump-title">{link.label}</span>
            <span className="hero__jump-circle">
              <Icon name={link.icon} size={22} />
            </span>
          </a>
        ))}
      </nav>
    </section>
  );
}
