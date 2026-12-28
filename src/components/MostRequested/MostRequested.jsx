import { mostRequestedPages } from '../../data/mostRequestedPages.js';
import PictureCard from '../shared/PictureCard.jsx';
import './MostRequested.css';

/** Row of the five most visited pages. */
export default function MostRequested() {
  return (
    <nav id="most-requested" className="container most-requested" aria-label="Most requested pages">
      <p className="most-requested__intro">
        <b>Most requested in the last ninety days,</b> by measured visits
      </p>
      <div className="most-requested__grid">
        {mostRequestedPages.map((page) => (
          <PictureCard key={page.name} {...page} loadFirst />
        ))}
      </div>
    </nav>
  );
}
