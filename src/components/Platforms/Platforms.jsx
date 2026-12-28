import { collections, platforms } from '../../data/platforms.js';
import PictureCard from '../shared/PictureCard.jsx';
import SectionTitle from '../shared/SectionTitle.jsx';
import CollectionCard from './CollectionCard.jsx';
import { t } from '../../i18n.js';
import './Platforms.css';

/** "Gherbal platforms": a row of picture cards, then a row of text cards. */
export default function Platforms() {
  return (
    <section id="platforms" className="platforms">
      <div className="container platforms__content">
        <SectionTitle>{t('Gherbal platforms', 'منصّات غربال')}</SectionTitle>
        <div className="platforms__grid">
          {platforms.map((platform) => (
            <PictureCard key={platform.name} {...platform} />
          ))}
        </div>
        <div className="platforms__collections">
          {collections.map((collection) => (
            <CollectionCard key={collection.name} {...collection} />
          ))}
        </div>
      </div>
    </section>
  );
}
