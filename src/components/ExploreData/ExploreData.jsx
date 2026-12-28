import { explorePages } from '../../data/explorePages.js';
import PictureCard from '../shared/PictureCard.jsx';
import SectionTitle from '../shared/SectionTitle.jsx';
import './ExploreData.css';

/** "Explore the data": six large picture cards. */
export default function ExploreData() {
  return (
    <section id="explore" className="container explore-data">
      <SectionTitle>Explore the data</SectionTitle>
      <div className="explore-data__grid">
        {explorePages.map((page) => (
          <PictureCard key={page.name} {...page} />
        ))}
      </div>
    </section>
  );
}
